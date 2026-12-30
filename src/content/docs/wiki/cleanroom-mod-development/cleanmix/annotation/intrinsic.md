---
title: "@Intrinsic"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @Intrinsic controls how an @Implements method merges when the target already has a method with the stripped name."
---

`@Intrinsic` controls how an [`@Implements`](/wiki/cleanroom-mod-development/cleanmix/annotation/implements/) method merges when the target already has a method with the stripped name.

Assume the mixin uses `@Implements(@Interface(iface = ISomething.class, prefix = "soft$"))` and the interface declares `int getSomething()`. Without `@Intrinsic`, the following implementation calls itself. Once `soft$` is stripped, the method replaces `getSomething()` and then calls itself.

```java
@Shadow
public abstract int getSomething();

public int soft$getSomething() {
    return this.getSomething(); // StackOverflowError once merged
}
```

## Modes

Keep the shadow above and replace only `soft$getSomething()` with one of these implementations.

```java title="Skip when present"
// Target already has getSomething(), so this isn't merged at all
@Intrinsic
public int soft$getSomething() {
    return this.getSomething();
}
```

```java title="Displace"
// Target's getSomething() is renamed, and the call below goes to the renamed copy
@Intrinsic(displace = true)
public int soft$getSomething() {
    return Math.max(0, this.getSomething());
}
```

| Mode | Target has the method | Target lacks it |
|---|---|---|
| `@Intrinsic` | Your method is skipped | Merged |
| `@Intrinsic(displace = true)` | Original renamed, your method calls it | Merged |

## Arguments

| Argument | Type | Default | Purpose |
|---|---|---|---|
| `displace` | `boolean` | `false` | Rename the existing method and call it, instead of skipping yours |
