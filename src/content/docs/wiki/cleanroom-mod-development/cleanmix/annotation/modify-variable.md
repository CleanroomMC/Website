---
title: "@ModifyVariable"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @ModifyVariable changes the value of one local variable or parameter of the target method, at a point you choose."
---

`@ModifyVariable` changes the value of one local variable or parameter of the target method, at a point you choose.

```java title="Target.java"
public void process() {
    int total = this.compute();
    this.use(total);
}
```

```java title="TargetMixin.java"
@ModifyVariable(method = "process", at = @At("STORE"), ordinal = 0)
private int addBonus(int total) {
    return total + 5;
}
```

```java title="Result" ins={3}
public void process() {
    int total = this.compute();
    total = this.addBonus(total);
    this.use(total);
}
```

The handler takes the variable and returns its new value. It may also take the target method's arguments.

## Choosing the variable

| Mode | How |
|---|---|
| Implicit | Set nothing. Works when exactly one local has the handler's type |
| `ordinal` | The nth local of the handler's type, zero-based |
| `index` | The local variable slot |
| `name` | The local's name. Needs a local variable table, so not for Vanilla |
| `argsOnly = true` | Search the parameters only. Faster when the variable is a parameter |

Discriminators apply in that order of priority: `ordinal`, then `index`, then `name`.

:::tip[Find the right local]
`print = true` logs the locals at the injection point instead of injecting.
:::

## `LOAD` and `STORE`

These points match reads and writes of the variable you chose.

| Point | Lands |
|---|---|
| `@At("LOAD")` | Before the variable is read |
| `@At("STORE")` | After the variable is written |

```java wrap
@ModifyVariable(method = "calculate", at = @At("HEAD"), ordinal = 0, argsOnly = true)
private int doubleBase(int base) {
    return base * 2;
}
```

:::caution
`@ModifyVariable` writes the variable back. Inside a loop, that write is visible to [`@Continue`](/wiki/cleanroom-mod-development/cleanmix/annotation/continue/#other-injectors) and may make it back off.
:::

## Arguments

| Argument | Type | Default | Purpose |
|---|---|---|---|
| `method` | `String[]` | `{}` | [Target selectors](/wiki/cleanroom-mod-development/cleanmix/target-selectors/) |
| `target` | `Desc[]` | `{}` | [`@Desc`](/wiki/cleanroom-mod-development/cleanmix/annotation/desc/) alternative to `method` |
| `at` | `At[]` | required | Where to change the variable, including `LOAD` and `STORE` |
| `slice` | `Slice[]` | `{}` | [`@Slice`](/wiki/cleanroom-mod-development/cleanmix/annotation/slice/)s that narrow `at` |
| `ordinal` | `int` | `-1` | The nth local of the handler's type |
| `index` | `int` | `-1` | The local variable slot |
| `name` | `String[]` | `{}` | Names to match |
| `argsOnly` | `boolean` | `false` | Search the parameters only |
| `print` | `boolean` | `false` | Log the locals instead of injecting |

Also takes the [common injector arguments](/wiki/cleanroom-mod-development/cleanmix/annotation/inject/#common-injector-arguments).
