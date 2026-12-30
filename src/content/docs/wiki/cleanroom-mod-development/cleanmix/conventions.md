---
title: "Conventions"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. Consistent names make handlers easier to find in crash reports."
---

Consistent names make handlers easier to find in crash reports. A mod ID prefix also helps prevent clashes when two mods add members to the same class.

## Naming

| Thing | Convention | Example |
|---|---|---|
| Mixin class | Target name plus `Mixin`, as a prefix or suffix. Pick one style per mod | `EntityPlayerMixin` |
| Handler | What it does, since crash reports show it | `preventFallDamage`, not `injectFall` |
| Added public members | Your mod id as a prefix | `examplemod$getCooldown()` |

## Class shape

```java wrap
@Mixin(EntityPlayer.class)
abstract class EntityPlayerMixin extends EntityLivingBase { // package-private, abstract, same superclass

    private EntityPlayerMixin(World world) { // only here for javac
        super(world);
    }

    @Override
    @Shadow
    public abstract void onUpdate();

    @Shadow
    public void wakeUpPlayer(boolean immediately, boolean updateWorld, boolean setSpawn) {
        throw new AssertionError();
    }

}
```

- **Package-private.** Nothing outside the mixin package should reference a mixin.
- **`abstract`.** Nobody can instantiate it, and shadows can be bare declarations.
- **Same superclass as the target.** Inherited members work on `this` without casts. Constructors you add for javac are ignored.

## Casting `this`

`this` has the mixin's type in source. To reach an interface another mixin added, cast through `Object`.

```java
((ITargetAccessor) (Object) this).examplemod$getValue();
```

javac rejects the direct cast, since it can't know both end up on the same class.

:::tip
For the target's own members, use [`@Shadow`](/wiki/cleanroom-mod-development/cleanmix/annotation/shadow/) instead of a cast.
:::

## Additions

Every member you add shares a namespace with every other mod's additions to the same class.

- Mark added members [`@Unique`](/wiki/cleanroom-mod-development/cleanmix/annotation/unique/).
- Prefix public and interface members with your mod id, above all [`@Accessor`](/wiki/cleanroom-mod-development/cleanmix/annotation/accessor/) and [`@Invoker`](/wiki/cleanroom-mod-development/cleanmix/annotation/invoker/) methods, which keep their declared names.

## Choosing an injector

| Change | Use |
|---|---|
| Run code at a point | [`@Inject`](/wiki/cleanroom-mod-development/cleanmix/annotation/inject/) |
| A value going into a call | [`@ModifyArg`](/wiki/cleanroom-mod-development/cleanmix/annotation/modify-arg/) |
| A value coming out of an expression | [`@ModifyExpressionValue`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/modify-expression-value/) |
| A method's return value | [`@ModifyReturnValue`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/modify-return-value/) |
| Whether a call happens | [`@WrapWithCondition`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/wrap-with-condition/) |
| Wrap or replace a call | [`@WrapOperation`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/wrap-operation/) |
| Wrap a whole method | [`@WrapMethod`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/wrap-method/) |
| Leave or skip ahead in a loop | [`@Break`](/wiki/cleanroom-mod-development/cleanmix/annotation/break/), [`@Continue`](/wiki/cleanroom-mod-development/cleanmix/annotation/continue/) |
| A local variable | [`@ModifyVariable`](/wiki/cleanroom-mod-development/cleanmix/annotation/modify-variable/) |
