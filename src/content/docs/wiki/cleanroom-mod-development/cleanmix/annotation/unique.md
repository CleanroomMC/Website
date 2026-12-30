---
title: "@Unique"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @Unique marks a member as an addition."
---

`@Unique` marks a member as an addition. It never replaces a target member with the same signature.

```java
@Mixin(Target.class)
abstract class TargetMixin {

    @Unique
    private int counter; // renamed if Target ever gains a counter field

    @Unique
    private void increment() {
        this.counter++;
    }

}
```

## On a clash

| Member | When the target already has it |
|---|---|
| `private` or `protected` | Renamed, so both exist |
| `public` method | Dropped, with a warning unless `silent = true` |
| `public` field | Not affected by `@Unique` |

:::tip
Put `@Unique` on the mixin class to mark every member. An [`@Interface`](/wiki/cleanroom-mod-development/cleanmix/annotation/implements/#interface) can do the same for one interface with `unique = true`.
:::

## Arguments

| Argument | Type | Default | Purpose |
|---|---|---|---|
| `silent` | `boolean` | `false` | Hide the warning when a public method is dropped |
