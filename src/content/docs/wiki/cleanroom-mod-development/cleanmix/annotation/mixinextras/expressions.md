---
title: "Expressions"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. An expression matches code with a Java-like string, such as this.fallDistance > 0.0."
---

An expression matches code with a Java-like string, such as `this.fallDistance > 0.0`. It's far more precise than a single `@At`, since it checks the whole shape.

Before using expressions, [enable them in your mixin config](#enabling-expressions).

```java title="Target.java"
public void fall() {
    if (this.fallDistance > 0.0F) {
        this.takeFallDamage();
    }
}
```

```java title="TargetMixin.java"
@Definition(id = "fallDistance", field = "Lcom/example/Target;fallDistance:F")
@Expression("this.fallDistance > 0.0")
@ModifyExpressionValue(method = "fall", at = @At("MIXINEXTRAS:EXPRESSION"))
private boolean onlyWhenAllowed(boolean original) {
    return original && ExampleMod.canFall(this);
}
```

```java title="Result" {1}
if (this.onlyWhenAllowed(this.fallDistance > 0.0F)) {
    this.takeFallDamage();
}
```

How it reads:

1. `@Definition` names `fallDistance` as a field. `this` needs no definition.
2. `@Expression` matches the comparison with both of its sides.
3. The handler targets the last operation, the `>`, so it takes and returns `boolean`.
4. Write `0.0`, since expressions don't tell `float` from `double`.

## Targeting part of an expression

`@(...)` marks the piece the injector targets. Without it, the whole expression is the target.

```java wrap
@Definition(id = "IllegalStateException", type = IllegalStateException.class)
@Expression("throw @(new IllegalStateException('Oh no!'))")
@ModifyExpressionValue(method = "process", at = @At("MIXINEXTRAS:EXPRESSION"))
private IllegalStateException addContext(IllegalStateException original) {
    return new IllegalStateException("While processing: " + original.getMessage(), original);
}
```

## Wildcards

`?` matches any expression or name.

```java wrap
@Definition(id = "emitGameEvent", method = "Lcom/example/Target;emitGameEvent(Lcom/example/GameEvent;Lcom/example/Entity;)V")
@Definition(id = "ENTITY_MOUNT", field = "Lcom/example/GameEvent;ENTITY_MOUNT:Lcom/example/GameEvent;")
@Expression("this.emitGameEvent(ENTITY_MOUNT, ?)")
@Inject(method = "addPassenger", at = @At(value = "MIXINEXTRAS:EXPRESSION", shift = At.Shift.AFTER))
private void afterMount(CallbackInfo ci) { }
```

:::caution
Don't target a wildcard with `@(?)`. Its real type may be narrower than you expect, and some shapes can't be targeted at all. For one argument of a call, use [`@ModifyArg`](/wiki/cleanroom-mod-development/cleanmix/annotation/modify-arg/).
:::

## `@Definition`

| Argument | Type | Defines |
|---|---|---|
| `id` | `String` | The name used in the expression |
| `method` | `String[]` | A method, in `@At("INVOKE")` format |
| `field` | `String[]` | A field, in `@At("FIELD")` format |
| `type` | `Class[]` | A type, for `new`, casts and `instanceof` |
| `local` | `Local[]` | A local, with [`@Local`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/local/) discriminators and a `type` |
| `remap` | `boolean` | Whether to remap `method` and `field`. Defaults to the injector's |

Define the same `id` more than once to match any of several members.

## `@Expression`

| Argument | Type | Purpose |
|---|---|---|
| `value` | `String[]` | The expressions, see the [language reference](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/expression-language/) |
| `id` | `String` | Picks this expression from `@At(id = ...)`, when a handler has several |

Both annotations are repeatable.

## Watch out for

- `true` and `1` look the same in bytecode, and so do `'A'` and `65`.
- Most comparisons look like their inverse, so `x >= y` can match `x < y`. `float` and `double` comparisons are the exception.
- Logic with jumps, such as `a && b` or `a ? b : c`, can't be matched. Comparisons work only as the outermost operation.

## Enabling expressions

Add a `mixinextras` block to your [mixin config](/wiki/cleanroom-mod-development/cleanmix/mixin-config/).

```json title="mixins.examplemod.json"
{
    "package": "com.example.examplemod.mixin",
    "mixinextras": {
        "minVersion": "0.5.7"
    },
    "mixins": [
        "TargetMixin"
    ]
}
```
