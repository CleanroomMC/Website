---
title: "Target Selectors"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. A target selector is the string in an injector's method, or in @At(target = ...), that names a field or method."
---

A target selector is the string in an injector's `method`, or in `@At(target = ...)`, that names a field or method. It can be as loose as a bare name or as strict as owner, name and descriptor.

```txt
[owner] name [quantifier] [descriptor]
```

| Part | Example | Notes |
|---|---|---|
| owner | `Lcom/example/Target;` or `com.example.Target.` | Optional. Defaults to the mixin's target |
| name | `tick`, `<init>`, `<clinit>` | The member name |
| quantifier | `*`, `+`, `{2}` | How many matches are allowed, see below |
| descriptor | `(II)Z` or `:I` | A method descriptor, or `:` plus a field type |

:::tip
[`@Desc`](/wiki/cleanroom-mod-development/cleanmix/annotation/desc/) builds the same thing from class literals, so the compiler checks it.
:::

## Examples

| Selector | Matches |
|---|---|
| `tick` | The first member named `tick` |
| `tick(I)V` | `tick` taking an `int` and returning `void` |
| `tick*` | Every member named `tick` |
| `tick+` | Every member named `tick`, failing if there are none |
| `*(III)Z` | Every method taking three `int`s and returning `boolean` |
| `health:I` | The `int` field `health` |
| `<init>(Ljava/lang/String;)V` | The constructor taking a `String` |
| `<clinit>` | The static initialiser |
| `Lcom/example/Helper;compute(I)I` | `compute` on `Helper`, for `@At(target = ...)` |
| `com.example.Helper.compute(I)I` | The same, with a dotted owner |

## Quantifiers

| Quantifier | Matches |
|---|---|
| none | The first matching target method. Injection points such as `INVOKE` can still match multiple instructions |
| `*` | Every match, zero is fine |
| `+` | Every match, at least one |
| `{n}` | Exactly `n` |
| `{n,}` | At least `n` |
| `{,n}` | At most `n` |
| `{n,m}` | Between `n` and `m` |

## Overloads

```java title="Target.java"
public class Target {
    public void process(int value) { }
    public void process(String value) { }
}
```

```java title="One overload"
@Inject(method = "process(I)V", at = @At("HEAD"))
private void onProcessInt(int value, CallbackInfo ci) { }
```

```java title="Every overload"
// The arguments differ, so the handler takes only the CallbackInfo
@Inject(method = "process*", at = @At("HEAD"))
private void onProcess(CallbackInfo ci) { }
```

## Lambdas and nested selectors

`->` selects lambdas inside a method. The part after the arrow matches the lambda by its functional interface method, such as `run` for a `Runnable` or `accept` for a `Consumer`.

```java title="Target.java"
public void schedule(Executor executor, List<Item> items) {
    executor.execute(() -> {                      // depth 1, Runnable.run
        items.forEach(item -> this.process(item)); // depth 2, Consumer.accept
    });
}
```

| Selector | Matches |
|---|---|
| `schedule -> run` | The `Runnable` lambda |
| `schedule ->{2} accept` | The `Consumer` lambda, two levels down |
| `schedule ->{1,2} *` | Every lambda one or two levels down |
| `schedule -> Ljava/lang/Runnable;run()V` | The `Runnable` lambda, with owner and descriptor |

```java
@Inject(method = "schedule -> run", at = @At("HEAD"))
private void onScheduledRun(CallbackInfo ci) {
    // runs at the start of the Runnable lambda
}
```

:::note[Requires CleanMix 0.8.0]
Nested selectors need [compatibility version](/wiki/cleanroom-mod-development/cleanmix/compatibility/) `0.8.0`. Older mixins ignore the part after `->` and log a warning.
:::

:::caution
Put a space on each side of `->`. A handler injecting into a lambda takes the lambda's own parameters, which start with any variables it captures.
:::

## Methods from other mixins

`@Merged(mixin::method)` selects a method another mixin merged into the target, by the name it has in that mixin. Handlers get a [mangled name](/wiki/cleanroom-mod-development/cleanmix/debugging/#reading-an-exported-class) when they merge, so this is how you inject into one.

```java title="OtherMod's mixin"
package com.othermod.mixin;

@Mixin(Target.class)
public abstract class TargetMixin {

    @Inject(method = "tick", at = @At("HEAD"))
    private void onTick(CallbackInfo ci) {
        OtherMod.spawnParticles(this);
    }

}
```

```java title="Your mixin" wrap
@Dynamic("onTick is merged by OtherMod's com.othermod.mixin.TargetMixin")
@Inject(method = "@Merged(com.othermod.mixin.TargetMixin::onTick)", at = @At("HEAD"), cancellable = true)
private void hideParticles(CallbackInfo ci) {
    if (!ExampleMod.showParticles()) {
        ci.cancel();
    }
}
```

```java title="Result" ins={8,9,10} wrap
public void tick() {
    this.handler$abcdefgh000$othermod$onTick(new CallbackInfo("tick", false));
    // ...
}

// Merged from com.othermod.mixin.TargetMixin
private void handler$abcdefgh000$othermod$onTick(CallbackInfo ci) {
    CallbackInfo ci2 = new CallbackInfo("handler$abcdefgh000$othermod$onTick", true);
    this.handler$bcdefghi000$examplemod$hideParticles(ci2);
    if (ci2.isCancelled()) return;
    OtherMod.spawnParticles(this);
}
```

| Selector | Matches |
|---|---|
| `@Merged(com.othermod.mixin.TargetMixin::onTick)` | The method `onTick` that mixin merged |
| `@Merged(com.othermod.mixin.TargetMixin::onTick(Lorg/spongepowered/asm/mixin/injection/callback/CallbackInfo;)V)` | One overload, by its descriptor in the mixin |
| `@Merged(com.othermod.mixin.TargetMixin::draw)` | `draw`, only when that mixin [overwrote](/wiki/cleanroom-mod-development/cleanmix/annotation/overwrite/) it |

- It matches at most one method.
- Mixin priority doesn't matter. Every mixin's methods [merge](/wiki/cleanroom-mod-development/cleanmix/injector-order/#stages) before any injector looks for targets.
- When the other mixin isn't there, `@Merged` matches nothing. The injector's `require` decides whether that's an error, so set `require = 0` for an optional mod.
- A mixin can't select its own methods with `@Merged`.
- For Minecraft members, `@Merged` also tries remapped names. See [Member names](/wiki/cleanroom-mod-development/cleanmix/mixin-edits/#member-names).

:::note[Added in CleanMix 0.9.0]
`@Merged` works at any [compatibility version](/wiki/cleanroom-mod-development/cleanmix/compatibility/).
:::

:::tip
Pair it with [`@Dynamic`](/wiki/cleanroom-mod-development/cleanmix/annotation/dynamic/). Its description shows up in the error when the injector finds nothing.
:::

:::caution[Don't copy mangled names]
CleanMix derives the identifier from the mixin class name and target index. A rename can change it. Use `@Merged` with the original handler name.
:::
