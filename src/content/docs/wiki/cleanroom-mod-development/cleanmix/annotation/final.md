---
title: "@Final"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @Final means two different things, depending on where it goes."
---

`@Final` means two different things, depending on where it goes.

| On | Effect |
|---|---|
| A [`@Shadow`](/wiki/cleanroom-mod-development/cleanmix/annotation/shadow/) field | The field is final. Writing it from the mixin logs an error, or throws with strict verification |
| An [`@Overwrite`](/wiki/cleanroom-mod-development/cleanmix/annotation/overwrite/) or injector method | That method behaves as if its mixin had the highest priority, so no later mixin replaces it |

```java title="Shadow field"
@Final
@Shadow
private String name; // target declares private final String name
```

```java title="Overwrite"
@Final
@Overwrite
public int getValue() {
    return 84; // no other mixin can replace this overwrite
}
```

:::tip
To write a final field, add [`@Mutable`](/wiki/cleanroom-mod-development/cleanmix/annotation/mutable/).
:::

`@Final` takes no arguments.
