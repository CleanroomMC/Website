---
title: "@Implements"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @Implements adds an interface to the target when its method names would clash with methods the target already has."
---

`@Implements` adds an interface to the target when its method names would clash with methods the target already has. Each interface gets a prefix. You write its methods with the prefix, and CleanMix strips it when it applies.

```java title="IScored.java"
public interface IScored {
    int getScore();
}
```

```java title="Target.java"
public class Target {
    private int kills;

    // Same name as IScored.getScore(), but a different meaning
    public int getScore() {
        return this.kills;
    }
}
```

```java title="TargetMixin.java"
// The mixin doesn't implement IScored in source, @Implements adds it
@Implements(@Interface(iface = IScored.class, prefix = "scored$"))
@Mixin(Target.class)
abstract class TargetMixin {

    @Unique
    private int bonus;

    public int scored$getScore() {
        return this.bonus;
    }

}
```

After CleanMix removes `scored$`, both methods have the same name and descriptor. The mixin replaces the original implementation, so even callers using `Target` now get the bonus. Use a distinct interface method name if you need to keep both behaviours.

:::tip
When the interface method should call the target's own method of the same name, see [`@Intrinsic`](/wiki/cleanroom-mod-development/cleanmix/annotation/intrinsic/).
:::

## `@Interface`

| Argument | Type | Default | Purpose |
|---|---|---|---|
| `iface` | `Class` | required | The interface to add |
| `prefix` | `String` | required | Prefix on the implementing methods. Must end in `$` |
| `unique` | `boolean` | `false` | Treat every implementing method as [`@Unique`](/wiki/cleanroom-mod-development/cleanmix/annotation/unique/) |
| `remap` | `Remap` | `ALL` | Which members to remap |

| `Remap` | Remaps |
|---|---|
| `ALL` | Every matching member, prefixed or not |
| `FORCE` | Like `ALL`, and fails the build when a mapping is missing |
| `ONLY_PREFIXED` | Prefixed members only |
| `NONE` | Nothing |

## Several interfaces

Suppose `INamed` declares `String getName()`. The target already supplies `getScore()`, so the mixin only needs to implement `getName()`.

```java
@Implements({
    @Interface(iface = IScored.class, prefix = "scored$"),
    @Interface(iface = INamed.class, prefix = "named$", unique = true)
})
@Mixin(Target.class)
abstract class TargetMixin {
    public String named$getName() {
        return "Example";
    }
}
```

## Arguments

| Argument | Type | Default | Purpose |
|---|---|---|---|
| `value` | `Interface[]` | required | The interfaces to add |
