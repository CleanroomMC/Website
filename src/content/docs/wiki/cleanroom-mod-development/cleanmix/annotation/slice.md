---
title: "@Slice"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @Slice limits the part of the method an @At searches."
---

`@Slice` limits the part of the method an [`@At`](/wiki/cleanroom-mod-development/cleanmix/annotation/at/) searches. It describes a spot by what's around it, so it survives changes that would shift an `ordinal`.

```java title="Target.java" {8}
private void foo(Bar bar) {
    for (Thing thing : bar.getThings()) {
        thing.processStuff();              // not this one
    }

    Thing special = bar.getSpecialThing();
    if (special.isReady()) {
        special.processStuff();            // this one
    }
}
```

```java title="With ordinal"
// Breaks when foo gains another processStuff() call above
@At(value = "INVOKE", target = "Lcom/example/Thing;processStuff()V", ordinal = 1)
```

```java title="With @Slice" wrap
@Inject(
    method = "foo",
    slice = @Slice(from = @At(value = "INVOKE", target = "Lcom/example/Thing;isReady()Z")),
    at = @At(value = "INVOKE", target = "Lcom/example/Thing;processStuff()V", ordinal = 0)
)
private void onSpecialProcess(Bar bar, CallbackInfo ci) { }
```

`ordinal` counts from the start of the slice.

## Bounds

```java
slice = @Slice(
    from = @At(value = "INVOKE", target = "Lcom/example/Bar;update()V"),
    to = @At(value = "INVOKE", target = "Lcom/example/Bar;notifyFoo()V")
)
```

| Bound | Default |
|---|---|
| `from` | `@At("HEAD")` |
| `to` | `@At("TAIL")` |

When a bound matches several instructions, add a specifier to its `value`.

| Specifier | Picks |
|---|---|
| `INVOKE:FIRST` | The first match |
| `INVOKE:LAST` | The last match |
| `INVOKE:ONE` | The only match, failing if there are more |

:::caution
`to` must land after `from`. An empty or backwards slice fails the injection.
:::

## Several slices

Give each slice an `id`, and point each `@At` at one with `slice`. A slice without an `id` is the default.

```java wrap
@Inject(
    method = "foo",
    slice = {
        @Slice(id = "beforeUpdate", to = @At(value = "INVOKE", target = "Lcom/example/Bar;update()V")),
        @Slice(id = "afterUpdate", from = @At(value = "INVOKE", target = "Lcom/example/Bar;update()V"))
    },
    at = {
        @At(value = "INVOKE", target = "Lcom/example/Bar;check()V", slice = "beforeUpdate"),
        @At(value = "INVOKE", target = "Lcom/example/Bar;check()V", slice = "afterUpdate")
    }
)
private void onCheck(Bar bar, CallbackInfo ci) { }
```

## Arguments

| Argument | Type | Default | Purpose |
|---|---|---|---|
| `id` | `String` | `""` | Name used by `@At(slice = ...)` |
| `from` | `At` | `HEAD` | Start of the slice |
| `to` | `At` | `TAIL` | End of the slice |
