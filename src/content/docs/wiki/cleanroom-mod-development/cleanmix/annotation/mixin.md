---
title: "@Mixin"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @Mixin turns a class into a mixin and names the classes it changes."
---

`@Mixin` turns a class into a mixin and names the classes it changes. List the class in your [mixin config](/wiki/cleanroom-mod-development/cleanmix/mixin-config/) as well.

```java
@Mixin(EntityPlayer.class)
abstract class EntityPlayerMixin { }
```

## Targets

```java title="Several classes"
// Every @Shadow must exist on every target
@Mixin({ EntityPlayer.class, EntityPlayerMP.class })
abstract class PlayerMixin { }
```

```java title="Private inner class"
// Strings use $ for inner classes, and imports don't apply
@Mixin(targets = "com.example.Outer$Inner")
abstract class InnerMixin { }
```

```java title="Anonymous class" wrap
// Numbered in order of appearance from 1. Check the bytecode, not decompiled source.
@Mixin(targets = "com.example.Outer$1")
abstract class AnonymousMixin { }
```

```java title="Another mod's class"
// Mod classes aren't obfuscated, so skip remapping
@Mixin(value = OtherModClass.class, remap = false)
abstract class OtherModMixin { }
```

`value` and `targets` can be used together. Use `targets` for classes you can't reference in source.

:::tip[Inner class constructors]
A non-static inner class's constructor takes the outer instance first.

```java
@Mixin(targets = "com.example.Outer$Inner")
abstract class InnerMixin {

    @Inject(method = "<init>(Lcom/example/Outer;I)V", at = @At("RETURN"))
    private void onConstructed(Outer outer, int value, CallbackInfo ci) { }

}
```
:::

:::tip[Lambdas]
To change code inside a lambda, select it with a [nested selector](/wiki/cleanroom-mod-development/cleanmix/target-selectors/#lambdas-and-nested-selectors), such as `method = "tick -> run"`.
:::

## Priority

Mixins on the same class apply lowest priority first. Priority also decides which [handler runs first](/wiki/cleanroom-mod-development/cleanmix/injector-order/#handlers-on-the-same-instruction) at a shared point.

```java wrap
@Mixin(value = EntityPlayer.class, priority = 2000) // applies after default-priority mixins
abstract class LateMixin { }
```

## Arguments

| Argument | Type | Default | Purpose |
|---|---|---|---|
| `value` | `Class[]` | `{}` | Targets as class literals |
| `targets` | `String[]` | `{}` | Targets as names, for classes you can't reference |
| `priority` | `int` | config's `mixinPriority` | Order among mixins on the same class |
| `remap` | `boolean` | `true` | Set `false` for classes that aren't obfuscated. Members can set `remap = true` again |
