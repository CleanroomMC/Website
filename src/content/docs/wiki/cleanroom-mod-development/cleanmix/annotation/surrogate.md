---
title: "@Surrogate"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @Surrogate gives an @Inject handler a second signature."
---

`@Surrogate` gives an [`@Inject`](/wiki/cleanroom-mod-development/cleanmix/annotation/inject/) handler a second signature. It shares the handler's name, and CleanMix uses it where the main signature doesn't fit.

Suppose one release declares `void tick(int power)` and another declares `void tick()`. Each release has exactly one `tick` method. The second handler supplies a default when the method has no argument.

```java title="Different releases"
@Inject(method = "tick", at = @At("HEAD"), require = 1)
private void onTick(int power, CallbackInfo ci) {
    ExampleMod.onPower(power);
}

@Surrogate
private void onTick(CallbackInfo ci) {
    ExampleMod.onPower(0);
}
```

In this separate example, `tick()` calls `flush()`. One version has a live integer local at the call and another has no locals.

```java title="Different locals" wrap
@Inject(method = "tick", at = @At(value = "INVOKE", target = "Lcom/example/Target;flush()V"),
        locals = LocalCapture.CAPTURE_FAILSOFT)
private void onTick(CallbackInfo ci, int someLocal) { }

// Used when someLocal isn't there
@Surrogate
private void onTick(CallbackInfo ci) { }
```

CleanMix 0.12.0 looks for the surrogate when a single target has an incompatible signature. When the injector selects several methods, it skips mismatched signatures before checking surrogates. Use a [shared callback](/wiki/cleanroom-mod-development/cleanmix/annotation/inject/#several-targets) or separate injectors in that case.

:::tip
Use [`@Group`](/wiki/cleanroom-mod-development/cleanmix/annotation/group/) when you need different injection points. A surrogate shares the original injection point.
:::

`@Surrogate` takes no arguments.
