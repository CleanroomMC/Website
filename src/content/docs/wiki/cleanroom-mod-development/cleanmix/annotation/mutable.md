---
title: "@Mutable"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @Mutable removes final from a target field, so your mixin can write it."
---

`@Mutable` removes `final` from a target field, so your mixin can write it.

```java title="Shadow"
@Mutable
@Final
@Shadow
private int value;

private void reset() {
    this.value = 0;
}
```

```java title="Accessor"
@Mixin(Target.class)
interface TargetAccessor {

    @Mutable
    @Accessor("value")
    void examplemod$setValue(int value);

}
```

:::caution[Constants can't change]
javac copies `static final` primitives and strings with a literal value into every place that reads them. Writing the field works, but nothing reads it. Change the uses instead, with [`@ModifyExpressionValue`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/modify-expression-value/) on the `CONSTANT`.
:::

`@Mutable` takes no arguments.
