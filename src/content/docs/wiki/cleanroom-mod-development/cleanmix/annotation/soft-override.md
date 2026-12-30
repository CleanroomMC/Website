---
title: "@SoftOverride"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @SoftOverride marks a method that overrides one another mixin added to a parent class."
---

`@SoftOverride` marks a method that overrides one another mixin added to a parent class. javac can't see that relationship, so the annotation tells the annotation processor it's intended.

```java title="EntityLivingMixin.java"
@Mixin(EntityLiving.class)
abstract class EntityLivingMixin {

    public void examplemod$onSpawn() { }

}
```

```java title="EntityZombieMixin.java" wrap
// EntityZombie extends EntityLiving, but this mixin doesn't extend EntityLivingMixin
@Mixin(EntityZombie.class)
abstract class EntityZombieMixin {

    @SoftOverride
    public void examplemod$onSpawn() {
        // runs for zombies instead of EntityLivingMixin's version
    }

}
```

:::tip
To change a method a subclass inherits from Vanilla, see [Overriding Inherited Methods](/wiki/cleanroom-mod-development/cleanmix/overriding-parent-methods/).
:::

`@SoftOverride` takes no arguments.
