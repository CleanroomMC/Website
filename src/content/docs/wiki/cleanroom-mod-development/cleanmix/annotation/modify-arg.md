---
title: "@ModifyArg"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @ModifyArg changes one argument of a call before the call runs."
---

`@ModifyArg` changes one argument of a call before the call runs.

```java title="Target.java"
public void spawnParticle() {
    this.addParticle(0.0F, 1.0F, 0.0F);
}
```

```java title="TargetMixin.java" wrap
@ModifyArg(method = "spawnParticle",
           at = @At(value = "INVOKE", target = "Lcom/example/Target;addParticle(FFF)V"),
           index = 1)
private float raise(float y) {
    return y + 0.5F;
}
```

```java title="Result" {2}
public void spawnParticle() {
    this.addParticle(0.0F, this.raise(1.0F), 0.0F);
}
```

## Handler

The handler takes the argument and returns its replacement. `index` can be left out when only one argument has the handler's type.

To see the other arguments too, take the call's full parameter list.

```java wrap
@ModifyArg(method = "spawnParticle",
           at = @At(value = "INVOKE", target = "Lcom/example/Target;addParticle(FFF)V"),
           index = 1)
private float raiseWhenCentered(float x, float y, float z) {
    return x == 0.0F && z == 0.0F ? y + 1.0F : y;
}
```

:::tip[Which injector?]
- A value going **into** a call is `@ModifyArg`.
- A local or parameter of the target method itself is [`@ModifyVariable`](/wiki/cleanroom-mod-development/cleanmix/annotation/modify-variable/).
- Several arguments of one call at once is [`@ModifyArgs`](/wiki/cleanroom-mod-development/cleanmix/annotation/modify-args/).
- The target method's own locals as context come from [`@Local`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/local/).
:::

## Arguments

| Argument | Type | Default | Purpose |
|---|---|---|---|
| `method` | `String[]` | `{}` | [Target selectors](/wiki/cleanroom-mod-development/cleanmix/target-selectors/) for the methods holding the call |
| `target` | `Desc[]` | `{}` | [`@Desc`](/wiki/cleanroom-mod-development/cleanmix/annotation/desc/) alternative to `method` |
| `at` | `At[]` | required | The call, an `INVOKE` point |
| `slice` | `Slice[]` | `{}` | [`@Slice`](/wiki/cleanroom-mod-development/cleanmix/annotation/slice/)s that narrow `at` |
| `index` | `int` | `-1` | Zero-based argument index |

Also takes the [common injector arguments](/wiki/cleanroom-mod-development/cleanmix/annotation/inject/#common-injector-arguments).
