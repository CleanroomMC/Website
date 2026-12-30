---
title: "@Local"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @Local captures a local variable of the target method into a handler at an injection point."
---

`@Local` captures a local variable of the target method into a handler at an injection point. With a `LocalRef` type, you can write it back too.

```java title="Target.java"
public void greet(Player player) {
    String name = player.getName();
    int color = 0xFFFFFFFF;

    if (player.isSneaking()) {
        // ...
    }
    this.show(name, color);
}
```

```java title="Read" wrap
@Inject(method = "greet", at = @At(value = "INVOKE", target = "Lcom/example/Player;isSneaking()Z"))
private void logName(Player player, CallbackInfo ci, @Local String name) {
    LOGGER.info("Greeting {}", name);
}
```

```java title="Read and write" wrap
@Inject(method = "greet", at = @At(value = "INVOKE", target = "Lcom/example/Player;isSneaking()Z"))
private void disguise(Player player, CallbackInfo ci, @Local LocalRef<String> name, @Local LocalIntRef color) {
    if (name.get().equals("LlamaLad7")) {
        name.set("Herobrine");
        color.set(0xFFFF0000);
    }
}
```

:::tip[Replaces `locals`]
`@Local` works with many injector types and captures only what you ask for. Prefer it over [`@Inject#locals`](/wiki/cleanroom-mod-development/cleanmix/local-capture/).
:::

## Choosing the variable

| Mode | How |
|---|---|
| Implicit | Set nothing. Works when exactly one local has the parameter's type |
| `ordinal` | The nth local of the parameter's type, zero-based |
| `index` | The local variable slot. Brittle |
| `name` | The local's name. Not for Vanilla, whose names are stripped |
| `argsOnly = true` | Search the target's parameters only |

:::tip
`@Local(print = true)` logs the locals in scope and skips the injection.
:::

## Writable types

| Local type | Parameter type |
|---|---|
| Any object `T` | `LocalRef<T>` |
| `int`, `long`, `float`, `double` | `LocalIntRef`, `LocalLongRef`, `LocalFloatRef`, `LocalDoubleRef` |
| `boolean`, `byte`, `char`, `short` | `LocalBooleanRef`, `LocalByteRef`, `LocalCharRef`, `LocalShortRef` |

Values you `set()` are written to the real local when your handler returns.

:::caution
That write-back stores to the variable. Inside a loop, it can make [`@Continue`](/wiki/cleanroom-mod-development/cleanmix/annotation/continue/#other-injectors) back off.
:::

## Arguments

| Argument | Type | Default | Purpose |
|---|---|---|---|
| `ordinal` | `int` | `-1` | The nth local of the parameter's type |
| `index` | `int` | `-1` | The local variable slot |
| `name` | `String[]` | `{}` | Names to match |
| `argsOnly` | `boolean` | `false` | Search the parameters only |
| `print` | `boolean` | `false` | Log the locals instead of injecting |
| `type` | `Class` | `void.class` | Only inside an [`@Definition`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/expressions/#definition) |
