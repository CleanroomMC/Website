---
title: "@ModifyReturnValue"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @ModifyReturnValue adjusts the value a method is about to return."
---

`@ModifyReturnValue` adjusts the value a method is about to return.

```java title="Target.java"
public float getSpeed() {
    return this.speed * 10.0F;
}
```

```java title="TargetMixin.java"
@ModifyReturnValue(method = "getSpeed", at = @At("RETURN"))
private float halveSpeed(float original) {
    return original / 2.0F;
}
```

```java title="Result" {2}
public float getSpeed() {
    return this.halveSpeed(this.speed * 10.0F);
}
```

:::tip[Replaces `setReturnValue`]
An [`@Inject`](/wiki/cleanroom-mod-development/cleanmix/annotation/inject/) that calls `cir.setReturnValue(...)` returns early and can skip later callbacks. `@ModifyReturnValue` chains.
:::

| Point | Changes |
|---|---|
| `@At("RETURN")` | Every `return` |
| `@At("TAIL")` | The last `return` only |
| `@At("MIXINEXTRAS:EXPRESSION")` | The `return` an [expression](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/expressions/) matches |

:::note[Not `@ModifyExpressionValue`]
[`@ModifyExpressionValue`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/modify-expression-value/) changes any value in the method. `@ModifyReturnValue` changes only what the method hands back.
:::

## Arguments

| Argument | Type | Default | Purpose |
|---|---|---|---|
| `method` | `String[]` | required | [Target selectors](/wiki/cleanroom-mod-development/cleanmix/target-selectors/) |
| `at` | `At[]` | required | Which `return`s |
| `slice` | `Slice[]` | `{}` | [`@Slice`](/wiki/cleanroom-mod-development/cleanmix/annotation/slice/)s that narrow `at` |
| `remap` / `require` / `expect` / `allow` | | | See [common injector arguments](/wiki/cleanroom-mod-development/cleanmix/annotation/inject/#common-injector-arguments) |
| `order` | `int` | `1000` | Order among modifiers of the same return |
