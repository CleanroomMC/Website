---
title: "Glossary"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. Look up common terms in mixin code and error messages."
---

| Term | Meaning |
|---|---|
| **Target class** | The class being changed. CleanMix rewrites its bytecode as it loads |
| **Target method** | The method in the target class an injector changes |
| **Mixin class** | A class with [`@Mixin`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixin/). Its members merge into the target, and the class itself never loads |
| **Merging** | Copying a mixin's members into the target and applying its changes |
| **Handler** | A method with an injector annotation. CleanMix inserts a call to it in the target |
| **Injector** | An annotation that inserts handler calls, such as [`@Inject`](/wiki/cleanroom-mod-development/cleanmix/annotation/inject/) or [`@Redirect`](/wiki/cleanroom-mod-development/cleanmix/annotation/redirect/) |
| **Injection point** | Where in the target method a handler call goes, written with [`@At`](/wiki/cleanroom-mod-development/cleanmix/annotation/at/) |
| **Target selector** | A string naming a member, used in `method` and `target`. See [Target Selectors](/wiki/cleanroom-mod-development/cleanmix/target-selectors/) |
| **Descriptor** | The JVM's encoding of a type or signature. `I` is `int`, `Ljava/lang/String;` is `String`, and `(IZ)V` is a method taking `int` and `boolean` and returning `void` |
| **Shadow** | A stand-in for a target member, declared with [`@Shadow`](/wiki/cleanroom-mod-development/cleanmix/annotation/shadow/) |
| **Overwrite** | Replacing a target method's whole body with [`@Overwrite`](/wiki/cleanroom-mod-development/cleanmix/annotation/overwrite/). The least compatible change |
| **Accessor / Invoker** | Generated members that reach a private field or method, see [`@Accessor`](/wiki/cleanroom-mod-development/cleanmix/annotation/accessor/) and [`@Invoker`](/wiki/cleanroom-mod-development/cleanmix/annotation/invoker/) |
| **Duck interface** | An interface a mixin adds to the target, so other code can cast to it |
| **Chaining** | Several mods changing the same instruction and all their changes applying. [`@Redirect`](/wiki/cleanroom-mod-development/cleanmix/annotation/redirect/), [`@ModifyConstant`](/wiki/cleanroom-mod-development/cleanmix/annotation/modify-constant/) and [`@Overwrite`](/wiki/cleanroom-mod-development/cleanmix/annotation/overwrite/) don't chain. [MixinExtras](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/) injectors do |
| **Sugar** | Extra handler parameters from MixinExtras, such as [`@Local`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/local/) and [`@Share`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/share/) |
| **LVT** | The local variable table, the bytecode's record of a method's locals. Other transformers can change it |
| **Synthetic member** | A member javac generates with no source of its own, such as a lambda body or bridge method |
| **Refmap** | A JSON file the annotation processor writes, mapping development names to obfuscated ones |
| **Remapping** | Translating names through the refmap. `remap = false` skips it for members that aren't obfuscated |
| **Mixin config** | The `mixins.<modid>.json` file, see [Mixin Config](/wiki/cleanroom-mod-development/cleanmix/mixin-config/) |
| **Mangled name** | The name a handler gets once merged, such as `handler$abcdefgh000$examplemod$onTick`. See [Debugging](/wiki/cleanroom-mod-development/cleanmix/debugging/#reading-an-exported-class) |
| **`@Merged`** | A target selector for a method another mixin merged, by its original name. See [Target Selectors](/wiki/cleanroom-mod-development/cleanmix/target-selectors/#methods-from-other-mixins) |
| **Mixin edit** | A change to another mod's mixin, made before it applies. See [Editing Foreign Mixins](/wiki/cleanroom-mod-development/cleanmix/mixin-edits/) |
| **Injector order** | The stage at which an injector applies, see [Injector Order](/wiki/cleanroom-mod-development/cleanmix/injector-order/) |
| **Compatibility version** | The CleanMix version a mixin was built against, see [Compatibility Versions](/wiki/cleanroom-mod-development/cleanmix/compatibility/) |
