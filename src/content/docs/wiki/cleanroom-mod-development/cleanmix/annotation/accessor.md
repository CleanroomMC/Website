---
title: "@Accessor"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @Accessor generates a getter or setter for a target field."
---

`@Accessor` generates a getter or setter for a target field. Put accessors in an interface mixin, and your code can cast the target to it.

```java title="Target.java"
public class Target {
    private int cooldown;
    private static int instances;
}
```

```java title="TargetAccessor.java"
@Mixin(Target.class)
public interface TargetAccessor {

    @Accessor("cooldown")
    int examplemod$getCooldown();

    @Accessor("cooldown")
    void examplemod$setCooldown(int cooldown);

    @Accessor("instances")
    static int getInstances() {
        throw new AssertionError();
    }

}
```

```java title="Usage.java"
TargetAccessor accessor = (TargetAccessor) target;
accessor.examplemod$setCooldown(accessor.examplemod$getCooldown() + 20);

int instances = TargetAccessor.getInstances();
```

| Kind | Signature |
|---|---|
| Getter | No parameters, returns the field type |
| Setter | One parameter of the field type, returns `void` |

Without `value`, the field name comes from the method name, by dropping `get`, `set` or `is`.

:::caution[Prefix instance accessors]
Accessors keep the name you declare. Two mods both declaring `getCooldown()` on the same class collide. Prefix instance accessors with your mod id and name the field in `value`. Static ones can't collide this way.
:::

:::tip
For a `final` field's setter, add [`@Mutable`](/wiki/cleanroom-mod-development/cleanmix/annotation/mutable/). To call methods, see [`@Invoker`](/wiki/cleanroom-mod-development/cleanmix/annotation/invoker/).
:::

## Arguments

| Argument | Type | Default | Purpose |
|---|---|---|---|
| `value` | `String` | `""` | The field name |
| `remap` | `boolean` | `true` | Set `false` for fields that aren't obfuscated |
