---
title: "Overriding Inherited Methods"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. Suppose Machine declares tick() and Kiln extends Machine inherits it unchanged."
---

Suppose `Machine` declares `tick()` and `Kiln extends Machine` inherits it unchanged. A mixin targeting `Kiln` has no `tick` body to inject into. Target `Machine` and limit the change to kilns.

## Submixin pattern

Inject on the class that declares the method, and override the handler in a child mixin for the subclass.

```java title="MachineMixin.java"
@Mixin(Machine.class)
abstract class MachineMixin {

    @WrapMethod(method = "tick")
    protected void examplemod$wrapTick(Operation<Void> original) {
        original.call(); // every other machine behaves as before
    }

}
```

```java title="KilnMixin.java"
@Mixin(Kiln.class)
abstract class KilnMixin extends MachineMixin {

    @Override
    protected void examplemod$wrapTick(Operation<Void> original) {
        if (ExampleMod.shouldSkipKilnTick()) {
            return;
        }
        original.call();
    }

}
```

[`@WrapMethod`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/wrap-method/) chains, so other mods wrap around you instead of replacing you. The child mixin can also [`@Shadow`](/wiki/cleanroom-mod-development/cleanmix/annotation/shadow/) the subclass's own members.

:::caution
The submixin pattern doesn't work when an interface is part of the hierarchy. Use the type check below there.
:::

## Type check

Inject on the declaring class and check the type of `this`.

```java title="MachineMixin.java"
@Mixin(Machine.class)
abstract class MachineMixin {

    @Inject(method = "tick", at = @At("HEAD"), cancellable = true)
    private void skipKilnTick(CallbackInfo ci) {
        if ((Object) this instanceof Kiln && ExampleMod.shouldSkipKilnTick()) {
            ci.cancel();
        }
    }

}
```

| | Submixin | Type check |
|---|---|---|
| Runs for | The subclass only | Every instance of the parent |
| Subclass members | Through `@Shadow` | Through casts |
| Works with interfaces | No | Yes |

:::tip
[`@SoftOverride`](/wiki/cleanroom-mod-development/cleanmix/annotation/soft-override/) solves a different problem. It marks a method that overrides one another mixin added to a parent class.
:::
