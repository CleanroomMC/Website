---
title: "@Desc"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @Desc describes a member with class literals instead of a target selector string."
---

`@Desc` describes a member with class literals instead of a [target selector](/wiki/cleanroom-mod-development/cleanmix/target-selectors/) string. The compiler checks the class literals. CleanMix still has to resolve the member name and signature.

```java title="String"
@Inject(method = "compute(II)I", at = @At("HEAD"))
private void onCompute(int a, int b, CallbackInfoReturnable<Integer> cir) { }
```

```java title="@Desc" wrap
@Inject(target = @Desc(value = "compute", ret = int.class, args = { int.class, int.class }), at = @At("HEAD"))
private void onCompute(int a, int b, CallbackInfoReturnable<Integer> cir) { }
```

:::caution[Every part is matched]
Unlike a selector, `@Desc` matches all of its parts. A missing `args` means **no arguments**, and a missing `ret` means `void`.
:::

## In `@At`

Use `desc` in place of `target`. Set `owner` when the member isn't on your target class.

```java wrap
@Redirect(
    method = "tick",
    at = @At(value = "FIELD", desc = @Desc(value = "value", owner = Holder.class, ret = int.class))
)
private int doubleValue(Holder instance) {
    return instance.value * 2;
}
```

## Arguments

| Argument | Type | Default | Purpose |
|---|---|---|---|
| `value` | `String` | required | The member name |
| `owner` | `Class` | the mixin's target | The class that declares the member |
| `ret` | `Class` | `void.class` | Return type, or field type |
| `args` | `Class[]` | `{}` | Parameter types. Ignored for fields |
| `id` | `String` | `""` | A name other selectors can refer to |
| `next` | `Next[]` | `{}` | Further steps for dynamic selectors |
| `min` / `max` | `int` | `0` / `Integer.MAX_VALUE` | How many matches are allowed, for calls and field accesses |

`@Desc` is repeatable.
