---
title: "@At"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @At says where in the target method an injector hooks."
---

`@At` says where in the target method an injector hooks. `value` picks the kind of injection point, and the other arguments narrow it down.

```java wrap
@Inject(method = "tick", at = @At(value = "INVOKE", target = "Lcom/example/Target;update()V"))
private void beforeUpdate(CallbackInfo ci) { }
```

## Injection points

| `value` | Matches | Key arguments |
|---|---|---|
| `HEAD` | The first instruction | |
| `RETURN` | Every `return` | |
| `TAIL` | The last `return` | |
| `INVOKE` | A method call | `target` |
| `INVOKE_ASSIGN` | Right after a call, once its result is stored | `target` |
| `INVOKE_STRING` | A `void` call with one `String` argument loaded from a literal | `target`, `args = "ldc=..."` |
| `FIELD` | A field read or write | `target`, `opcode`, `args = "array=..."` |
| `NEW` | An object creation | `target` |
| `CONSTANT` | A literal | `args` |
| `JUMP` | A jump, such as an `if` test | `opcode` |
| `LOAD` / `STORE` | A local read or write, in [`@ModifyVariable`](/wiki/cleanroom-mod-development/cleanmix/annotation/modify-variable/) only | |
| `CTOR_HEAD` | The start of a constructor body | `args = "enforce=..."` |
| `MIXINEXTRAS:EXPRESSION` | A Java-like [expression](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/expressions/) | |

## Where each point lands

```java wrap
public int clamp(int value) {
    // HEAD
    if (value < 0) {
        // RETURN, ordinal 0
        return 0;
    }
    int result = this.limit(value); // INVOKE before the call, INVOKE_ASSIGN after the store
    this.count++;                   // FIELD on GETFIELD and PUTFIELD of count
    // RETURN ordinal 1, and TAIL
    return result;
}
```

## Points in detail

Each line below shows a separate value for an injector's `at` argument.

```java title="INVOKE" wrap
@At(value = "INVOKE", target = "Lcom/example/Target;limit(I)I")
@At(value = "INVOKE", target = "Lcom/example/Target;limit(I)I", shift = At.Shift.AFTER) // after the call
```

```java title="INVOKE_STRING" wrap
// Only Profiler.startSection("tick")
@At(value = "INVOKE_STRING", target = "Lnet/minecraft/profiler/Profiler;startSection(Ljava/lang/String;)V", args = "ldc=tick")
```

```java title="FIELD" wrap
@At(value = "FIELD", target = "Lcom/example/Target;count:I", opcode = Opcodes.PUTFIELD) // writes only
@At(value = "FIELD", target = "Lcom/example/Target;items:[I", args = "array=get")       // items[i] reads
@At(value = "FIELD", target = "Lcom/example/Target;items:[I", args = "array=length")    // items.length
```

```java title="NEW" wrap
@At(value = "NEW", target = "com/example/Particle")               // any constructor
@At(value = "NEW", target = "(FFF)Lcom/example/Particle;")        // one constructor
```

```java title="CONSTANT" wrap
@At(value = "CONSTANT", args = "intValue=64")
@At(value = "CONSTANT", args = "stringValue=minecraft:stone")
@At(value = "CONSTANT", args = "classValue=net/minecraft/entity/player/EntityPlayer")
@At(value = "CONSTANT", args = "nullValue=true")
```

```java title="JUMP"
@At(value = "JUMP", opcode = Opcodes.IFEQ, ordinal = 0)
```

```java title="CTOR_HEAD" wrap
@At("CTOR_HEAD")                                      // after field initialisers
@At(value = "CTOR_HEAD", args = "enforce=POST_DELEGATE") // right after super(...) or this(...)
@At(value = "CTOR_HEAD", args = "enforce=PRE_BODY")      // first line of the body, by line numbers
```

:::tip[Constructors]
`HEAD` in a constructor lands before `super(...)`, where `this` isn't usable yet. Use `CTOR_HEAD` or `RETURN` for constructors.
:::

## Picking one match

Points usually match several instructions. Narrow them down, most robust first.

1. A [`@Slice`](/wiki/cleanroom-mod-development/cleanmix/annotation/slice/) around the area you want.
2. A more specific `target`, `args` or [expression](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/expressions/).
3. `ordinal`, the zero-based index among the matches.

```java wrap
@At(value = "INVOKE", target = "Lcom/example/Target;update()V", ordinal = 1) // the second call
```

## Shifting

`shift` moves the injection off the matched instruction.

| `shift` | Moves |
|---|---|
| `NONE` | Nowhere. The default |
| `BEFORE` | One instruction back |
| `AFTER` | One instruction forward, such as after a call returns |
| `BY` | `by` instructions, forward or back |

:::caution[Avoid `Shift.BY`]
Instruction counts change with every compiler and every other transformer. The default shift limit is zero. Configure [`maxShiftBy`](/wiki/cleanroom-mod-development/cleanmix/mixin-config/#injectors). Find a better point instead.
:::

## Remapping

:::caution[`remap` passes down]
`remap = false` on the injector also turns off remapping for its `@At`. When the injector targets a mod method but the `@At` names a Vanilla member, set `remap = true` on the `@At` again.

```java wrap
@Inject(method = "modMethod", remap = false,
        at = @At(value = "INVOKE", target = "Lnet/minecraft/entity/Entity;onUpdate()V", remap = true))
private void beforeEntityUpdate(CallbackInfo ci) { }
```
:::

## Arguments

| Argument | Type | Default | Purpose |
|---|---|---|---|
| `value` | `String` | required | The injection point, or a custom `InjectionPoint` class name |
| `target` | `String` | `""` | The member to match, as a [target selector](/wiki/cleanroom-mod-development/cleanmix/target-selectors/) |
| `desc` | `Desc` | | [`@Desc`](/wiki/cleanroom-mod-development/cleanmix/annotation/desc/) alternative to `target` |
| `ordinal` | `int` | `-1` | Which match to use. `-1` uses all |
| `opcode` | `int` | `-1` | The opcode for `FIELD` and `JUMP` |
| `args` | `String[]` | `{}` | Named arguments, such as `ldc=tick` |
| `shift` | `Shift` | `NONE` | See [Shifting](#shifting) |
| `by` | `int` | `0` | Distance for `Shift.BY` |
| `slice` | `String` | `""` | `id` of the [`@Slice`](/wiki/cleanroom-mod-development/cleanmix/annotation/slice/) to search in |
| `id` | `String` | `""` | Joins the injector's `id` as `"<injector>:<at>"` in `CallbackInfo.getId()` |
| `remap` | `boolean` | `true` | See [Remapping](#remapping) |
| `unsafe` | `boolean` | `true` | Allows points inside constructors for injectors that would refuse them |
