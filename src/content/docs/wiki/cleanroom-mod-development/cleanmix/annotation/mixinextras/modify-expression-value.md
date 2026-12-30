---
title: "@ModifyExpressionValue"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @ModifyExpressionValue adjusts the value an expression produces."
---

`@ModifyExpressionValue` adjusts the value an expression produces. It works on calls, field reads, constants, `new`, and anything an [expression](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/expressions/) can match.

```java title="Target.java"
public void tick() {
    if (this.shouldFly()) {
        this.fly();
    }
}
```

```java title="TargetMixin.java" wrap
@ModifyExpressionValue(method = "tick", at = @At(value = "INVOKE", target = "Lcom/example/Target;shouldFly()Z"))
private boolean onlyWhenAllowed(boolean original) {
    return original && ExampleMod.isFlyingAllowed();
}
```

```java title="Result" {2}
public void tick() {
    if (this.onlyWhenAllowed(this.shouldFly())) {
        this.fly();
    }
}
```

The handler takes the value and returns the adjusted one. It may also take the target method's arguments.

## Points

Choose one of these alternatives for `at`. The last one also needs an `@Expression`.

```java wrap
@At(value = "INVOKE", target = "Lcom/example/Target;shouldFly()Z")
@At(value = "FIELD", target = "Lcom/example/Target;speed:F")
@At(value = "CONSTANT", args = "intValue=64")
@At(value = "NEW", target = "(FFF)Lcom/example/Particle;")
@At("MIXINEXTRAS:EXPRESSION")
```

```java wrap
@ModifyExpressionValue(method = "getMaxStackSize", at = @At(value = "CONSTANT", args = "intValue=64"))
private int biggerStacks(int original) {
    return original * 2;
}
```

:::caution
Return something built from `original`. Ignoring it throws away every other mod's change to the same value.
:::

## Arguments

| Argument | Type | Default | Purpose |
|---|---|---|---|
| `method` | `String[]` | required | [Target selectors](/wiki/cleanroom-mod-development/cleanmix/target-selectors/) |
| `at` | `At[]` | required | The expression |
| `slice` | `Slice[]` | `{}` | [`@Slice`](/wiki/cleanroom-mod-development/cleanmix/annotation/slice/)s that narrow `at` |
| `remap` / `require` / `expect` / `allow` | | | See [common injector arguments](/wiki/cleanroom-mod-development/cleanmix/annotation/inject/#common-injector-arguments) |
| `order` | `int` | `1000` | Order among modifiers of the same value |
