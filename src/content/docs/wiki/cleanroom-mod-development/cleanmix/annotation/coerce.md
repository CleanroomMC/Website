---
title: "@Coerce"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @Coerce lets a handler use a supertype, or a related type, where CleanMix would otherwise demand the exact one."
---

`@Coerce` lets a handler use a supertype, or a related type, where CleanMix would otherwise demand the exact one.

```java title="Inaccessible parameter" wrap
// The field's real type is package-private, so take it as Object
@Redirect(method = "process",
          at = @At(value = "FIELD", target = "Lcom/example/Target;secret:Lcom/example/Secret;", opcode = Opcodes.PUTFIELD))
private void onSetSecret(Target instance, @Coerce Object secret) { }
```

```java title="Inaccessible return" wrap
// @Coerce on the method coerces the return type, which CleanMix casts back
@Coerce
@Redirect(method = "process",
          at = @At(value = "FIELD", target = "Lcom/example/Target;secret:Lcom/example/Secret;", opcode = Opcodes.GETFIELD))
private Object onGetSecret(Target instance) {
    return ExampleMod.replacementSecret();
}
```

```java title="Captured boolean"
// tick() stores a boolean in its first local before calling flush().
@Inject(method = "tick", locals = LocalCapture.CAPTURE_FAILHARD,
        at = @At(value = "INVOKE", target = "Lcom/example/Target;flush()V"))
private void onTick(CallbackInfo ci, @Coerce boolean flag) { }
```

| Use | Where |
|---|---|
| A type you can't import | `@Redirect` parameters and return |
| An interface another mixin adds | Any handler parameter |
| `boolean`, `byte`, `char` or `short` locals | `@Inject` local capture |

:::caution
The real value must still be an instance of the real type. `@Coerce` only changes what your handler declares.
:::

`@Coerce` takes no arguments.
