---
title: "@Invoker"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @Invoker generates a method that calls a target method or constructor, including private ones."
---

`@Invoker` generates a method that calls a target method or constructor, including private ones.

```java title="Target.java"
public class Target {
    private int computeValue(int base) { return base * 2; }
    private Target(int value) { }
}
```

```java title="TargetInvoker.java"
@Mixin(Target.class)
public interface TargetInvoker {

    @Invoker("computeValue")
    int examplemod$computeValue(int base);

    @Invoker("<init>")
    static Target create(int value) {
        throw new AssertionError();
    }

}
```

```java title="Usage.java"
int value = ((TargetInvoker) target).examplemod$computeValue(21);
Target created = TargetInvoker.create(42);
```

The signature must match the target method exactly. Without `value`, the name comes from the method name, by dropping `call` or `invoke`.

:::caution[Prefix instance invokers]
Invokers keep the name you declare, like [accessors](/wiki/cleanroom-mod-development/cleanmix/annotation/accessor/). Prefix instance invokers with your mod id. Static ones, including constructors, don't need it.
:::

## Arguments

| Argument | Type | Default | Purpose |
|---|---|---|---|
| `value` | `String` | `""` | The method name, or `<init>` for a constructor |
| `remap` | `boolean` | `true` | Set `false` for methods that aren't obfuscated |
