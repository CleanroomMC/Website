---
title: "@Share"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @Share passes a value between handlers during one call of the target method."
---

`@Share` passes a value between handlers during one call of the target method. It needs no field, so it's thread-safe and holds nothing afterwards.

```java title="Target.java"
public void tick() {
    this.render(this.calculate());
}
```

```java title="TargetMixin.java" wrap
@ModifyArg(method = "tick", at = @At(value = "INVOKE", target = "Lcom/example/Target;render(I)V"))
private int remember(int value, @Share("value") LocalIntRef shared) {
    shared.set(value);
    return value;
}

@Inject(method = "tick", at = @At("TAIL"))
private void renderExtra(CallbackInfo ci, @Share("value") LocalIntRef shared) {
    ExampleMod.renderExtra(shared.get());
}
```

The parameter type is one of the [`LocalRef`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/local/#writable-types) types. Handlers with the same `value` get the same reference. A value nobody set reads as `0`, `false` or `null`.

## Across mixin classes

IDs are scoped to the mixin class. Set `namespace` to share between classes.

```java wrap
@Inject(method = "tick", at = @At("HEAD"))
private void cache(CallbackInfo ci, @Share(value = "lookup", namespace = "examplemod") LocalRef<String> lookup) {
    lookup.set(ExampleMod.expensiveLookup());
}
```

## Arguments

| Argument | Type | Default | Purpose |
|---|---|---|---|
| `value` | `String` | required | The shared value's ID |
| `namespace` | `String` | the mixin class | Set it to share across mixin classes |
