---
title: "@ModifyArgs"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @ModifyArgs changes several arguments of one call through an Args bundle."
---

`@ModifyArgs` changes several arguments of one call through an [`Args`](/wiki/cleanroom-mod-development/cleanmix/args/) bundle.

```java title="Target.java"
public void spawnAt(float x, float y, float z, boolean interpolate) {
    this.doSpawn(x, y, z, interpolate);
}
```

```java title="TargetMixin.java" wrap
@ModifyArgs(method = "spawnAt", at = @At(value = "INVOKE", target = "Lcom/example/Target;doSpawn(FFFZ)V"))
private void offsetSpawn(Args args) {
    args.set(0, args.<Float>get(0) + 1.0F);
    args.set(2, args.<Float>get(2) + 1.0F);
}
```

```java title="Result" {1}
this.doSpawn(x + 1.0F, y, z + 1.0F, interpolate);
```

The handler returns `void` and takes `Args`, optionally followed by the target method's arguments.

:::caution[Slower than `@ModifyArg`]
Every call builds an `Args` object and boxes primitives. Use [`@ModifyArg`](/wiki/cleanroom-mod-development/cleanmix/annotation/modify-arg/) when one argument is enough.
:::

## Superconstructor calls

`@ModifyArgs` reaches `super(...)` arguments, where `this` doesn't exist yet.

```java title="Target.java"
public class Target extends Base {
    Target(int x, int y) {
        super(x, y);
    }
}
```

```java title="TargetMixin.java" wrap
@ModifyArgs(method = "<init>", at = @At(value = "INVOKE", target = "Lcom/example/Base;<init>(II)V"))
private static void doubleX(Args args) {
    args.set(0, args.<Integer>get(0) * 2);
}
```

## Arguments

| Argument | Type | Default | Purpose |
|---|---|---|---|
| `method` | `String[]` | `{}` | [Target selectors](/wiki/cleanroom-mod-development/cleanmix/target-selectors/) for the methods holding the call |
| `target` | `Desc[]` | `{}` | [`@Desc`](/wiki/cleanroom-mod-development/cleanmix/annotation/desc/) alternative to `method` |
| `at` | `At[]` | required | The call, an `INVOKE` point |
| `slice` | `Slice[]` | `{}` | [`@Slice`](/wiki/cleanroom-mod-development/cleanmix/annotation/slice/)s that narrow `at` |

Also takes the [common injector arguments](/wiki/cleanroom-mod-development/cleanmix/annotation/inject/#common-injector-arguments).
