---
title: "@Cancellable"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @Cancellable gives a compatible injector a CallbackInfo that can cancel the target method."
---

`@Cancellable` gives a compatible injector a [`CallbackInfo`](/wiki/cleanroom-mod-development/cleanmix/callback-info/) that can cancel the target method.

Import `com.llamalad7.mixinextras.sugar.Cancellable` for the annotation. CleanMix also has a callback interface named `Cancellable`.

```java title="Target.java"
public void renderHeart(HeartType type) {
    Texture texture = type.getTexture();
    this.draw(texture);
}
```

```java title="TargetMixin.java" wrap
@ModifyExpressionValue(method = "renderHeart",
                       at = @At(value = "INVOKE", target = "Lcom/example/HeartType;getTexture()Lcom/example/Texture;"))
private Texture skipPoisonHearts(Texture texture, @Cancellable CallbackInfo ci) {
    if (texture == Textures.POISON_HEART) {
        ci.cancel();
    }
    return texture;
}
```

| Target returns | Parameter |
|---|---|
| `void` | `@Cancellable CallbackInfo ci` |
| A value | `@Cancellable CallbackInfoReturnable<R> cir` |

The method returns once every handler at that point has run.

:::tip[Inside a wrapper chain]
Every [`@WrapOperation`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/wrap-operation/) on the same operation shares one `CallbackInfo`. An outer wrapper can check `ci.isCancelled()` to see whether an inner one cancelled.
:::

`@Cancellable` takes no arguments.
