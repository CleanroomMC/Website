---
title: "Args"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. Args holds every argument of the call a @ModifyArgs handler targets."
---

`Args` holds every argument of the call a [`@ModifyArgs`](/wiki/cleanroom-mod-development/cleanmix/annotation/modify-args/) handler targets. CleanMix generates one per injection site.

```java title="Target.java"
public void spawnAt(float x, float y, float z, boolean interpolate) {
    this.doSpawn(x, y, z, interpolate);
}
```

```java title="TargetMixin.java" wrap
@ModifyArgs(method = "spawnAt", at = @At(value = "INVOKE", target = "Lcom/example/Target;doSpawn(FFFZ)V"))
private void offsetSpawn(Args args) {
    float x = args.get(0);
    args.set(0, x + 1.0F);
}
```

```java title="Result" {2}
public void spawnAt(float x, float y, float z, boolean interpolate) {
    this.doSpawn(x + 1.0F, y, z, interpolate);
}
```

## Methods

| Method | Purpose |
|---|---|
| `size()` | Number of arguments |
| `get(int index)` | The argument at `index`, cast to the type you assign it to |
| `set(int index, T value)` | Replaces one argument |
| `setAll(Object... values)` | Replaces every argument at once |

:::caution[Exact primitive types]
`set` and `setAll` check primitive types exactly. Passing an `int` where a `float` is expected throws, even though Java would widen it. Use `1.0F`, not `1`.
:::

```java
args.setAll(0.0F, 64.0F, 0.0F, false);
```
