---
title: "Enum Extensions"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. An enum extension adds new constants to an existing enum."
---

An enum extension adds new constants to an existing enum. Declare the mixin itself as an `enum`, and each constant you write is appended to the target.

```java title="Rarity.java"
public enum Rarity {
    COMMON(TextFormatting.WHITE, "Common"),
    RARE(TextFormatting.AQUA, "Rare");

    public final TextFormatting color;
    public final String displayName;

    Rarity(TextFormatting color, String displayName) {
        this.color = color;
        this.displayName = displayName;
    }
}
```

```java title="RarityMixin.java"
@Mixin(Rarity.class)
enum RarityMixin {
    EXAMPLEMOD_MYTHIC(TextFormatting.LIGHT_PURPLE, "Mythic");

    // Shadows Rarity(TextFormatting, String), the body never runs
    RarityMixin(TextFormatting color, String displayName) {
    }
}
```

```java title="Result" ins={4}
public enum Rarity {
    COMMON(TextFormatting.WHITE, "Common"),
    RARE(TextFormatting.AQUA, "Rare"),
    EXAMPLEMOD_MYTHIC(TextFormatting.LIGHT_PURPLE, "Mythic");
    Rarity(TextFormatting color, String displayName) {
        this.color = color;
        this.displayName = displayName;
    }

    public final TextFormatting color;
    public final String displayName;
}
```

List the enum in your [mixin config](/wiki/cleanroom-mod-development/cleanmix/mixin-config/) like any other mixin.

:::note[Requires CleanMix 0.6.0]
Enum extensions need [compatibility version](/wiki/cleanroom-mod-development/cleanmix/compatibility/) `0.6.0` or later. Building with the current annotation processor gives you that.
:::

## Using the new constant

Your own code can't reference the mixin enum, so look the constant up on the target once and keep it.

```java
public final class ExampleRarities {

    public static final Rarity MYTHIC = Rarity.valueOf("EXAMPLEMOD_MYTHIC");

}
```

`values()`, `valueOf`, `ordinal()`, `EnumMap` and `EnumSet` all see the new constant.

## Constructors

Constructors in an enum extension are implicit [`@Shadow`](/wiki/cleanroom-mod-development/cleanmix/annotation/shadow/)s. Each must match a constructor the target already has, and their bodies are never merged.

## Ordinals

New constants go after the existing ones, in the order mixins apply. When the target's constructor wants the final ordinal, such as a numeric id, use `MixinIntrinsics.currentEnumOrdinal()`.

```java title="Element.java"
public enum Element {
    FIRE(0),
    WATER(1);

    Element(int id) { /* ... */ }
}
```

```java title="ElementMixin.java" wrap
@Mixin(Element.class)
enum ElementMixin {
    EXAMPLEMOD_ASH(MixinIntrinsics.currentEnumOrdinal()); // 2, or later if other mods add constants first

    ElementMixin(int id) {
    }
}
```

:::caution
`currentEnumOrdinal()` only works inside an enum extension constant's arguments. Anywhere else it throws.
:::

## Constant bodies

Constants can have their own class bodies. CleanMix makes the target non-final so the body can subclass it.

```java
// This variant assumes Rarity declares public boolean hasGlint().
@Mixin(Rarity.class)
enum RarityMixin {
    EXAMPLEMOD_MYTHIC(TextFormatting.LIGHT_PURPLE, "Mythic") {
        @Override
        public boolean hasGlint() {
            return true;
        }
    };

    RarityMixin(TextFormatting color, String displayName) {
    }

    @Shadow
    public boolean hasGlint() {
        throw new AssertionError();
    }
}
```

## Rules

:::danger[Don't switch on the mixin enum]
A `switch` on the mixin enum type uses the mixin's own ordinals, so CleanMix rejects it. Switch on the target instead.

```java
@Unique
private boolean examplemod$isCommon() {
    switch ((Rarity) (Object) this) {
        case COMMON:
            return true;
        default:
            return false;
    }
}
```
:::

:::caution[Existing switches use `default`]
A `switch` elsewhere that was compiled before your constant existed sends it to the `default` branch. Patch those sites with an injector when the constant needs its own behaviour.
:::

- Prefix constant names with your mod id. A clash with another mod's constant fails the mixin, or skips it when the config isn't `required`.
- Constants can't carry `@Shadow` or `@Unique`.
- The extension can hold other mixin members as usual, such as shadows, injectors and unique helpers.
