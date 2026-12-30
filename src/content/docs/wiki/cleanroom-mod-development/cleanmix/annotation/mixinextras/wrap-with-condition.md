---
title: "@WrapWithCondition"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @WrapWithCondition decides whether a void call or a field write happens."
---

`@WrapWithCondition` decides whether a `void` call or a field write happens. When several mods add a condition, it only happens when all of them return `true`.

```java title="Target.java"
public void draw(float partialTicks) {
    this.render(partialTicks);
}
```

```java title="TargetMixin.java" wrap
@WrapWithCondition(method = "draw", at = @At(value = "INVOKE", target = "Lcom/example/Target;render(F)V"))
private boolean onlyWhenVisible(Target instance, float partialTicks) {
    return ExampleMod.isVisible();
}
```

```java title="Result" ins={2,4}
public void draw(float partialTicks) {
    if (this.onlyWhenVisible(this, partialTicks)) {
        this.render(partialTicks);
    }
}
```

## Handler signatures

The handler returns `boolean`, and may take the target method's arguments at the end.

| Wrapping | Handler |
|---|---|
| Instance call | `boolean handler(Owner obj, <args>)` |
| Static call | `boolean handler(<args>)` |
| Field write | `boolean handler(Owner obj, T value)` |
| Static field write | `boolean handler(T value)` |

```java wrap
@WrapWithCondition(method = "markDirty",
                   at = @At(value = "FIELD", target = "Lcom/example/Target;dirty:Z", opcode = Opcodes.PUTFIELD))
private boolean onlyWhenTracking(Target instance, boolean value) {
    return ExampleMod.isTrackingDirty();
}
```

:::caution
Returning `false` skips the operation for every mod. Do it only when that's the point.
:::

## Arguments

| Argument | Type | Default | Purpose |
|---|---|---|---|
| `method` | `String[]` | required | [Target selectors](/wiki/cleanroom-mod-development/cleanmix/target-selectors/) |
| `at` | `At[]` | required | The call or field write |
| `slice` | `Slice[]` | `{}` | [`@Slice`](/wiki/cleanroom-mod-development/cleanmix/annotation/slice/)s that narrow `at` |
| `remap` / `require` / `expect` / `allow` | | | See [common injector arguments](/wiki/cleanroom-mod-development/cleanmix/annotation/inject/#common-injector-arguments) |
| `order` | `int` | `1000` | Order among conditions on the same operation |
