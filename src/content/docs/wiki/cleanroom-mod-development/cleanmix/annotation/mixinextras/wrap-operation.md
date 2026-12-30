---
title: "@WrapOperation"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @WrapOperation wraps one operation."
---

`@WrapOperation` wraps one operation. Your handler gets an `Operation` that runs the original, or the next mod's wrapper around it.

```java title="Target.java"
public void tick() {
    int number = this.expensiveCalculation(true);
}
```

```java title="TargetMixin.java" wrap
@WrapOperation(method = "tick", at = @At(value = "INVOKE", target = "Lcom/example/Target;expensiveCalculation(Z)I"))
private int cacheCalculation(Target instance, boolean flag, Operation<Integer> original) {
    if (ExampleMod.hasCachedValue()) {
        return ExampleMod.getCachedValue();
    }
    return original.call(instance, flag);
}
```

```txt title="Wrapper order (pseudocode)"
// Mod A applied first, mod B second
int number = modB$wrap(this, true, (i, f) ->
                 modA$wrap(i, f, (i2, f2) ->
                     i2.expensiveCalculation(f2)));
```

## `Operation`

```java
R call(Object... args);
```

Pass everything that comes before the `Operation` in your handler, in order. Change any of it to change what the operation receives.

:::caution
If you never call `original.call(...)`, the original and any remaining inner wrappers are skipped. Only do that on purpose.
:::

## Handler signatures

Every handler ends with `Operation<R>`, and may take the target method's arguments after it.

| Wrapping | Handler |
|---|---|
| Instance call | `R handler(Owner obj, <args>, Operation<R> original)` |
| Static call | `R handler(<args>, Operation<R> original)` |
| `super.` call | `R handler(ThisClass obj, <args>, Operation<R> original)` |
| Field read | `T handler(Owner obj, Operation<T> original)` |
| Static field read | `T handler(Operation<T> original)` |
| Field write | `void handler(Owner obj, T value, Operation<Void> original)` |
| Static field write | `void handler(T value, Operation<Void> original)` |
| `new Foo(a, b)` | `Foo handler(A a, B b, Operation<Foo> original)` |
| `instanceof` | `boolean handler(Object obj, Operation<Boolean> original)` |
| Primitive comparison | `boolean handler(P left, P right, Operation<Boolean> original)` |
| Reference comparison | `boolean handler(Object left, Object right, Operation<Boolean> original)` |
| Array read | `E handler(E[] array, int index, Operation<E> original)` |
| Array write | `void handler(E[] array, int index, E value, Operation<Void> original)` |
| Cast | `C handler(Object obj, Operation<C> original)` |

## More examples

```java title="instanceof" wrap
@WrapOperation(method = "process", constant = @Constant(classValue = Player.class))
private boolean includeFakePlayers(Object obj, Operation<Boolean> original) {
    return original.call(obj) || obj instanceof FakePlayer;
}
```

```java title="new" wrap
@WrapOperation(method = "spawnParticle", at = @At(value = "NEW", target = "(FFF)Lcom/example/Particle;"))
private Particle biggerParticle(float x, float y, float z, Operation<Particle> original) {
    Particle particle = original.call(x, y, z);
    particle.setScale(2.0F);
    return particle;
}
```

```java title="Field write" wrap
@WrapOperation(method = "takeDamage",
               at = @At(value = "FIELD", target = "Lcom/example/Target;health:I", opcode = Opcodes.PUTFIELD))
private void clampHealth(Target instance, int value, Operation<Void> original) {
    original.call(instance, Math.max(0, value));
}
```

## Arguments

| Argument | Type | Default | Purpose |
|---|---|---|---|
| `method` | `String[]` | required | [Target selectors](/wiki/cleanroom-mod-development/cleanmix/target-selectors/) |
| `at` | `At[]` | `{}` | Calls, field accesses or `new` to wrap |
| `constant` | `Constant[]` | `{}` | `instanceof` checks and comparisons to wrap |
| `slice` | `Slice[]` | `{}` | [`@Slice`](/wiki/cleanroom-mod-development/cleanmix/annotation/slice/)s that narrow the search |
| `remap` / `require` / `expect` / `allow` | | | See [common injector arguments](/wiki/cleanroom-mod-development/cleanmix/annotation/inject/#common-injector-arguments) |
| `order` | `int` | `1000` | Order among wrappers on the same operation |
