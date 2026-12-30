---
title: "@Pseudo"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @Pseudo targets a class that isn't on your compile classpath and may be missing at runtime, usually from an optional mod."
---

`@Pseudo` targets a class that isn't on your compile classpath and may be missing at runtime, usually from an optional mod. When the class is missing, the mixin is skipped.

```java wrap
@Pseudo
@Mixin(targets = "com.othermod.gui.CustomGuiScreen")
abstract class CustomGuiScreenMixin extends GuiScreen { // same superclass as the real target

    @Inject(method = "initGui", at = @At("HEAD"))
    private void onInitGui(CallbackInfo ci) { }

}
```

The annotation processor can't see the real class, so it works from the superclass you extend. That's how `initGui` above still gets its obfuscated name through `GuiScreen`.

:::caution[Members declared on the missing class]
The processor can't remap obfuscated members that the missing class declares itself. Give those [`@Shadow`](/wiki/cleanroom-mod-development/cleanmix/annotation/shadow/)s and [`@Overwrite`](/wiki/cleanroom-mod-development/cleanmix/annotation/overwrite/)s their `aliases` by hand.
:::

:::tip
Pair `@Pseudo` with a [config plugin](/wiki/cleanroom-mod-development/cleanmix/config-plugin/) when the mixin should also depend on the mod being loaded.
:::

`@Pseudo` takes no arguments.
