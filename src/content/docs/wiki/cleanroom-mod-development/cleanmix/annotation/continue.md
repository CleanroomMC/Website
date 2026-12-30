---
title: "@Continue"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @Continue skips to the next iteration of a loop when its handler returns true."
---

`@Continue` skips to the next iteration of a loop when its handler returns `true`. It behaves as if a `continue;` statement sat right before the selected instruction.

```java title="Target.java"
public class Target {

    public void spawnAll(int count) {
        for (int i = 0; i < count; i++) {
            this.spawn(i);
        }
    }

}
```

```java title="TargetMixin.java" wrap
@Mixin(Target.class)
abstract class TargetMixin {

    @Continue(method = "spawnAll", at = @At(value = "INVOKE", target = "Lcom/example/Target;spawn(I)V"))
    private boolean skipSpawn(int count) {
        return ExampleMod.isSpawningPaused();
    }

}
```

```java title="Result" ins={3}
public void spawnAll(int count) {
    for (int i = 0; i < count; i++) {
        if (this.skipSpawn(count)) continue;
        this.spawn(i);
    }
}
```

The handler works the same as [`@Break`](/wiki/cleanroom-mod-development/cleanmix/annotation/break/#handler)'s. It returns `boolean` and can take the target method's arguments.

## Where it lands

Bytecode doesn't record where a `for` loop's body ends and its update begins. These two loops compile to the same instructions:

```java
for (int i = 0; i < n; i++) { body(); }
int i = 0; while (i < n) { body(); i++; }
```

Without `to`, the jump lands on the counters at the end of the loop, or on the backward jump when there are none. A counter is a statement that only uses locals, writes a variable the condition reads, and runs on every path, such as `i++` or `i += step`.

| Loop | Lands on | Needs `to` |
|---|---|---|
| `for (...; ...; i++)` or `i += step` | The update | No |
| for-each over an array | The index increment | No |
| for-each over an `Iterable` | The `hasNext()` check | No |
| `while (cond)` with no counter | The condition | No |
| `while (i < n) { ...; i++; }` | The `i++`, which Java's `continue` would skip and loop forever | No |
| An update through a field or call, like `node = node.next` | The update, once selected | Yes |
| `do-while`, or `while (true)` ending in `if (done) break;` | The final test, once selected | Yes |

When the handler returns `true`, the loop runs its update and checks its condition again. Otherwise it finishes the body first.

## Selecting the next iteration with `to`

`to` matches one instruction after `at`. The jump lands where that instruction's statement starts, together with any counters right before it.

```java title="Target.java"
public void tickChain(Node head) {
    for (Node node = head; node != null; node = node.next) {
        node.tick();
    }
}
```

```java title="TargetMixin.java" wrap
@Continue(
    method = "tickChain",
    at = @At(value = "INVOKE", target = "Lcom/example/Node;tick()V"),
    to = @At(value = "FIELD", target = "Lcom/example/Node;next:Lcom/example/Node;")
)
private boolean skipSleeping() {
    return ExampleMod.isSleeping();
}
```

```java title="Result" ins={2}
for (Node node = head; node != null; node = node.next) {
    if (this.skipSleeping()) continue;
    node.tick();
}
```

A loop tested at the end needs `to` on its test. The bytecode of `if (x) break; } while (c);` matches `} while (!x && c);`, so `@Continue` can't find where the test starts by itself.

```java title="Target.java"
public void processAll(int count) {
    int i = 0;
    do {
        this.process(i);
    } while (++i < count);
}
```

```java title="TargetMixin.java"
@Continue(
    method = "processAll",
    at = @At(value = "INVOKE", target = "Lcom/example/Target;process(I)V"),
    to = @At(value = "JUMP", opcode = Opcodes.IF_ICMPLT)
)
private boolean skipBlocked() {
    return ExampleMod.isBlocked();
}
```

```java title="Result" ins={2}
do {
    if (this.skipBlocked()) continue;
    this.process(i);
} while (++i < count); // lands on ++i, then the test
```

`to` also picks the loop, so it doesn't need `loop`.

:::caution[`to` rules]
- It must match exactly one instruction, after `at`, in a loop around `at`.
- Counters can't be matched, since no `@At` reaches local-only code. Select the statement after them.
- Selecting a statement inside an `if`, or the second half of `&&`/`||`, fails. Select the first `JUMP` of the test instead.
:::

## Technical details

### The hang check

Skipping a write the condition reads can loop forever. `@Continue` follows every path from `at` to the next iteration, and fails when **every** path writes a variable or field the condition reads.

```java title="Target.java"
public void visitAll(Node node) {
    while (node != null) {
        this.visit(node);
        node = node.next; // advances the loop
    }
}
```

```java title="Rejected" wrap
@Continue(method = "visitAll", at = @At(value = "INVOKE", target = "Lcom/example/Target;visit(Lcom/example/Node;)V"))
private boolean skip() { return true; }
// @Continue in Target::visitAll would skip the write to local 'node' at line 4.
// Every path ... writes a variable the loop condition reads ...
// Select the statement that writes it with 'to' ...
```

```java title="Fixed" wrap
@Continue(
    method = "visitAll",
    at = @At(value = "INVOKE", target = "Lcom/example/Target;visit(Lcom/example/Node;)V"),
    to = @At(value = "FIELD", target = "Lcom/example/Node;next:Lcom/example/Node;")
)
private boolean skip() { return true; }
```

A write that only some paths make is fine, because some iterations already skip it.

```java
for (int i = 0; i < n && !found; i++) {
    // @Continue here is allowed
    if (matches(i)) {
        found = true;
    }
}
```

:::tip
When `at` sits inside the statement that advances the loop, as in `while (s.endsWith(" ")) s = s.substring(1);`, no landing can work. Continuing there would loop forever in plain Java too, so pick another `at`.
:::

### Other injectors

When the jump would skip code another injector already added, `@Continue` backs off and logs a warning. `require` turns that into an error. A lower `order` applies `@Continue` first. See [Injector Order](/wiki/cleanroom-mod-development/cleanmix/injector-order/#break-and-continue) for the trade-off.

## Errors

| Message contains | Fix |
|---|---|
| `selected an instruction outside of any loop` | Point `at` inside a loop |
| `found no loop around both the selected instruction and 'to'` | Keep `at` and `to` in the same loop |
| `'to' must select a statement after the injection point` | Match something later with `to` |
| `lands partway through an if statement or a condition joined with && or \|\|` | Match the first `JUMP` of that test with `to` |
| `cannot find where the condition starts in a loop tested at the end` | Match the final test with `to` |
| `would skip the write to ...` | See [The hang check](#the-hang-check) |
| `would leave a finally or synchronized block` | Move `at` outside that block |
| `did not apply because its jump would skip ...` | See [Other injectors](#other-injectors) |

<details>
<summary>Survey of vanilla 1.12.2</summary>

A static survey ran these rules over every loop in the Minecraft 1.12.2 client, with `at` on the first statement of each loop body.

| Landing | Vanilla |
|---|---|
| Automatic, on the backward jump | 1107 |
| Automatic, on counters | 2337 |
| `to` on an update or a later statement | 74 |
| `to` on the test of a loop tested at the end | 28 |
| Another `at`, since the first statement advances the loop | 131 |
| None, the body is empty | 11 |
| **Total** | **3688** |

Each loop in the update row has an instruction `to` can match.

</details>

## Arguments

| Argument | Type | Default | Purpose |
|---|---|---|---|
| `method` | `String[]` | `{}` | [Target selectors](/wiki/cleanroom-mod-development/cleanmix/target-selectors/) for the methods to inject into |
| `target` | `Desc[]` | `{}` | [`@Desc`](/wiki/cleanroom-mod-development/cleanmix/annotation/desc/) alternative to `method` |
| `at` | `At[]` | required | Where the `continue` goes, see [`@At`](/wiki/cleanroom-mod-development/cleanmix/annotation/at/) |
| `loop` | `At[]` | `{}` | One instruction inside the loop to continue |
| `to` | `At[]` | `{}` | One instruction in the statement where the next iteration starts |
| `slice` | `Slice[]` | `{}` | [`@Slice`](/wiki/cleanroom-mod-development/cleanmix/annotation/slice/)s for `at` |
| `remap` / `require` / `expect` / `allow` / `constraints` | | | See [common injector arguments](/wiki/cleanroom-mod-development/cleanmix/annotation/inject/#common-injector-arguments) |
| `order` | `int` | `1000` | See [Injector Order](/wiki/cleanroom-mod-development/cleanmix/injector-order/) |
