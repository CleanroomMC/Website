---
title: "@Break"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @Break leaves a loop when its handler returns true."
---

`@Break` leaves a loop when its handler returns `true`. It behaves as if a `break;` statement sat right before the selected instruction.

```java title="Target.java"
public class Target {

    public void tickAll(List<Entity> entities) {
        for (Entity entity : entities) {
            entity.update();
        }
    }

}
```

```java title="TargetMixin.java" wrap
@Mixin(Target.class)
abstract class TargetMixin {

    @Break(method = "tickAll", at = @At(value = "INVOKE", target = "Lcom/example/Entity;update()V"))
    private boolean stopWhenFrozen() {
        return ExampleMod.isFrozen();
    }

}
```

```java title="Result" ins={3}
public void tickAll(List<Entity> entities) {
    for (Entity entity : entities) {
        if (this.stopWhenFrozen()) break;
        entity.update();
    }
}
```

## Handler

The handler returns `boolean`. It can take the target method's arguments, in order, the same way an [`@Inject`](/wiki/cleanroom-mod-development/cleanmix/annotation/inject/) handler does.

```java wrap
@Break(method = "tickAll", at = @At(value = "INVOKE", target = "Lcom/example/Entity;update()V"))
private boolean stopAtLimit(List<Entity> entities) {
    return entities.size() > 100;
}
```

:::tip[No allocation]
The handler takes no `CallbackInfo`, so a hot loop allocates nothing per iteration.
:::

## Picking the loop

By default the jump leaves the innermost loop around `at`. Labels like `outer:` don't survive compilation, so `loop` takes their place. It matches one instruction inside the loop you want, and the innermost loop around that instruction is used.

```java title="Target.java"
public void scan(List<Chunk> chunks) {
    for (Chunk chunk : chunks) {                  // hasNext() ordinal 0
        for (Entity entity : chunk.getEntities()) { // hasNext() ordinal 1
            this.visit(entity);
        }
    }
}
```

```java title="TargetMixin.java" wrap
@Break(
    method = "scan",
    at = @At(value = "INVOKE", target = "Lcom/example/Target;visit(Lcom/example/Entity;)V"),
    loop = @At(value = "INVOKE", target = "Ljava/util/Iterator;hasNext()Z", ordinal = 0)
)
private boolean stopScanning() {
    return ExampleMod.foundEnough();
}
```

```java title="Result" ins={2,5}
public void scan(List<Chunk> chunks) {
    outer:
    for (Chunk chunk : chunks) {
        for (Entity entity : chunk.getEntities()) {
            if (this.stopScanning()) break outer;
            this.visit(entity);
        }
    }
}
```

:::caution
`loop` must match exactly one instruction in the method, and that loop must contain `at`. Use `ordinal` to narrow it down.
:::

When `loop` matches a jump that already leaves the loop, such as the condition's exit test or an existing `break`, the handler's jump goes to the same place.

## Scenarios

| Loop | Select |
|---|---|
| A loop with one way out, including `do-while` and `while (true)` ending in `if (done) break;` | `at` only |
| An outer loop (`break outer;`) | `loop` matching an instruction in the outer loop |
| Several ways out, such as labelled `break` or `continue` to an outer loop | `loop` matching the exit jump to take |
| A loop that only ends through `return` or `throw` | Not supported, there is no exit to jump to |

## Technical details

### How it finds the exit

Bytecode has no loop instructions. A loop is a backward jump to its first instruction, and javac lays each loop out in one block. `@Break` follows the loop's own exit jumps instead of guessing from the layout, because javac sends jumps straight to their final target.

```java
if (ready) {
    while (queue.hasNext()) { /* ... */ } // exits past the else branch
} else {
    /* ... */
}
```

When a loop has several exits, `@Break` takes the one its first test jumps to, which is the condition of a `for` or `while` loop.

<details>
<summary>Survey of vanilla 1.12.2</summary>

A static survey ran these rules over every loop in the Minecraft 1.12.2 client.

| Exit used | Vanilla |
|---|---|
| The only exit | 3651 |
| The first test's exit, out of several | 30 |
| The last test's fall-through, out of several | 2 |
| None, the loop only ends through `return` or `throw` | 5 |
| **Total** | **3688** |

</details>

### Other injectors

When the jump would skip code another injector already added, `@Break` backs off and logs a warning. `require` turns that into an error. A lower `order` applies `@Break` first. See [Injector Order](/wiki/cleanroom-mod-development/cleanmix/injector-order/#break-and-continue) for the trade-off.

## Errors

| Message contains | Fix |
|---|---|
| `selected an instruction outside of any loop` | Point `at` (or `loop`) inside a loop |
| `injection point is outside the selected loop` | Make `loop` select a loop that contains `at` |
| `matched N instructions ... expected one` | Add an `ordinal` to `loop` |
| `found N exits ... select the exit jump with 'loop'` | Match the exit you want with `loop = @At(value = "JUMP", ...)` |
| `has no exit to jump to` | The loop only ends through `return` or `throw`. Use a cancellable [`@Inject`](/wiki/cleanroom-mod-development/cleanmix/annotation/inject/) instead |
| `would leave a finally or synchronized block` | Move `at` outside the `try`/`finally` or `synchronized` block |
| `produces unverifiable code` | A local read after the loop isn't assigned yet at `at`. Pick a later `at` |
| `did not apply because its jump would skip ...` | Another injector added code the jump skips. See [Other injectors](#other-injectors) |

## Arguments

| Argument | Type | Default | Purpose |
|---|---|---|---|
| `method` | `String[]` | `{}` | [Target selectors](/wiki/cleanroom-mod-development/cleanmix/target-selectors/) for the methods to inject into |
| `target` | `Desc[]` | `{}` | [`@Desc`](/wiki/cleanroom-mod-development/cleanmix/annotation/desc/) alternative to `method` |
| `at` | `At[]` | required | Where the `break` goes, see [`@At`](/wiki/cleanroom-mod-development/cleanmix/annotation/at/) |
| `loop` | `At[]` | `{}` | One instruction inside the loop to leave, or the exit jump to take |
| `slice` | `Slice[]` | `{}` | [`@Slice`](/wiki/cleanroom-mod-development/cleanmix/annotation/slice/)s for `at` |
| `remap` / `require` / `expect` / `allow` / `constraints` | | | See [common injector arguments](/wiki/cleanroom-mod-development/cleanmix/annotation/inject/#common-injector-arguments) |
| `order` | `int` | `1000` | See [Injector Order](/wiki/cleanroom-mod-development/cleanmix/injector-order/) |
