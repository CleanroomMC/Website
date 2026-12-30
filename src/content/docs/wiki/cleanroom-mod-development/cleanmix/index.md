---
title: "Mixins in CleanMix 0.12.0"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. Write, register and test your first mixin."
---

CleanMix changes classes as they load. Check for a Cleanroom event or hook first. If you need to change a specific line inside a method, a mixin can reach it.

## Your first mixin

Suppose your mod has a kiln that sometimes fires twice. You want to see which recipe starts each firing. With CleanMix set up in your development environment, try this small example before targeting Minecraft.

```java title="Kiln.java"
package com.example.examplemod;

public class Kiln {
    public void fire(String recipe) {
        System.out.println("Heating " + recipe);
    }
}
```

Put the mixin in its own package. `HEAD` runs the handler before the first line of `fire`. The handler takes the same argument as `fire`, followed by a callback object.

```java title="KilnMixin.java"
package com.example.examplemod.mixin;

import com.example.examplemod.Kiln;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfo;

@Mixin(value = Kiln.class, remap = false)
abstract class KilnMixin {
    @Inject(method = "fire", at = @At("HEAD"), require = 1)
    private void examplemod$traceRecipe(String recipe, CallbackInfo ci) {
        System.out.println("Starting " + recipe);
    }
}
```

Use `remap = false` here because you own `Kiln`. Keep remapping enabled for Minecraft members. Save this file under `src/main/resources`.

```json title="mixins.examplemod.json"
{
    "required": true,
    "package": "com.example.examplemod.mixin",
    "mixins": ["KilnMixin"]
}
```

[Register the config](/wiki/cleanroom-mod-development/cleanmix/registering-mixins/) with `MixinConfigs: mixins.examplemod.json` in your manifest. Launch the game and call `new Kiln().fire("brick")` from your mod after startup. Look for these lines in order.

```txt
Starting brick
Heating brick
```

If you see only the second line, check that your launch picked up the config. If startup fails, [check the target and handler signatures](/wiki/cleanroom-mod-development/cleanmix/debugging/). Once it works, put a breakpoint in the handler to see who called `fire`.

## Choose a tool

| Goal | Start with |
|---|---|
| Stop a recipe before it starts | [Cancel an injection](/wiki/cleanroom-mod-development/cleanmix/annotation/inject/#cancelling) |
| Change the heat a calculation returns | [ModifyReturnValue](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/modify-return-value/) |
| Run code around a call to the heater | [WrapOperation](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/wrap-operation/) |
| Read a private temperature field | [Accessor](/wiki/cleanroom-mod-development/cleanmix/annotation/accessor/) |
| Fix a conflict with another mod's handler | [Editing Foreign Mixins](/wiki/cleanroom-mod-development/cleanmix/mixin-edits/) |

## Reading the examples

The reference pages use small classes such as `com.example.Target` and omit imports and unrelated methods. Replace the example names with your own. Blocks labelled "Result" show the effect in Java. CleanMix generates bytecode, so the exact handler names and local variables may differ.

## Start here

| Page | Covers |
|---|---|
| [Glossary](/wiki/cleanroom-mod-development/cleanmix/glossary/) | The terms used across these pages |
| [Conventions](/wiki/cleanroom-mod-development/cleanmix/conventions/) | Naming and structure that keep mixins readable and compatible |
| [Mixin Config](/wiki/cleanroom-mod-development/cleanmix/mixin-config/) | The `mixins.<modid>.json` file |
| [Registering Your Mixins](/wiki/cleanroom-mod-development/cleanmix/registering-mixins/) | Making CleanMix load that config |
| [Target Selectors](/wiki/cleanroom-mod-development/cleanmix/target-selectors/) | The strings in `method` and `target` |

## Guides

| Page | Covers |
|---|---|
| [Injector Order](/wiki/cleanroom-mod-development/cleanmix/injector-order/) | Which handler runs first, and what each injector sees |
| [Overriding Inherited Methods](/wiki/cleanroom-mod-development/cleanmix/overriding-parent-methods/) | Changing an inherited method for one subclass |
| [Enum Extensions](/wiki/cleanroom-mod-development/cleanmix/enum-extensions/) | Adding constants to an existing enum |
| [Editing Foreign Mixins](/wiki/cleanroom-mod-development/cleanmix/mixin-edits/) | Changing or cancelling another mod's mixins |
| [Compatibility Versions](/wiki/cleanroom-mod-development/cleanmix/compatibility/) | How CleanMix keeps older mods working |
| [Debugging](/wiki/cleanroom-mod-development/cleanmix/debugging/) | Exporting classes, catching missed injections and hot reload |

## Reference

- [Annotations](/wiki/cleanroom-mod-development/cleanmix/annotation/) for `@Mixin`, `@Inject`, `@Redirect`, `@Break`, `@Continue` and the rest
- [MixinExtras](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/) for injectors that chain with other mods

:::note[Prefer MixinExtras where it overlaps]
MixinExtras ships with Cleanroom. Its injectors compose when several mods touch the same spot, so prefer them over `@Redirect`, `@ModifyConstant` and `@Overwrite`.
:::

## Supporting API

| Page | Covers |
|---|---|
| [`CallbackInfo`](/wiki/cleanroom-mod-development/cleanmix/callback-info/) | The object every `@Inject` handler receives |
| [`LocalCapture`](/wiki/cleanroom-mod-development/cleanmix/local-capture/) | Capturing locals with `@Inject` |
| [`Args`](/wiki/cleanroom-mod-development/cleanmix/args/) | The bundle a `@ModifyArgs` handler receives |
| [Config Plugin](/wiki/cleanroom-mod-development/cleanmix/config-plugin/) | Deciding in code which mixins apply |
| [`MixinEnvironment`](/wiki/cleanroom-mod-development/cleanmix/mixin-environment/) | Runtime state and debug options |

## Technical reference

If you maintain a launcher or a transformation cache, see [Platform integration](/wiki/cleanroom-mod-development/cleanmix/platform-integration/). Mod authors can use mixins without implementing these hooks.
