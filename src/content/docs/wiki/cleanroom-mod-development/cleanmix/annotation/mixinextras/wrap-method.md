---
title: "@WrapMethod"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @WrapMethod wraps a whole method."
---

`@WrapMethod` wraps a whole method. Your handler gets the method's arguments and an `Operation` that runs the body, or the next mod's wrapper around it.

```java title="Target.java"
public int riskyCalculation(String input) {
    if (input.isEmpty()) {
        throw new IllegalStateException("Missing input");
    }
    return input.length();
}
```

```java title="TargetMixin.java"
@WrapMethod(method = "riskyCalculation")
private int guard(String input, Operation<Integer> original) {
    try {
        return original.call(input);
    } catch (IllegalStateException e) {
        return 0;
    }
}
```

## When to use it

| Goal | Example |
|---|---|
| Surround the body | `try`/`catch`, a lock, timing |
| Run before and after, even if someone cancels | An `@Inject` at `TAIL` doesn't run when another mod cancels at `HEAD`. A wrapper always gets control back |
| Skip the method | Return without calling `original` |

```java
@WrapMethod(method = "tick")
private void timeTick(Operation<Void> original) {
    long start = System.nanoTime();
    try {
        original.call();
    } finally {
        ExampleMod.recordTickTime(System.nanoTime() - start);
    }
}
```

:::caution
Not calling `original.call(...)` skips the body and any wrappers further down the chain.
:::

:::tip
Sugar parameters mostly don't work here. [`@Share`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/share/) does, for passing values to injectors inside the method.
:::

## Arguments

| Argument | Type | Default | Purpose |
|---|---|---|---|
| `method` | `String[]` | required | [Target selectors](/wiki/cleanroom-mod-development/cleanmix/target-selectors/) |
| `remap` / `require` / `expect` / `allow` | | | See [common injector arguments](/wiki/cleanroom-mod-development/cleanmix/annotation/inject/#common-injector-arguments) |
| `order` | `int` | `1000` | Order among wrappers of the same method |
