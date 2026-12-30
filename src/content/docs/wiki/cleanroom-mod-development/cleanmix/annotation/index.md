---
title: "Annotations"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. CleanMix is driven by annotations in org.spongepowered.asm.mixin and its subpackages."
---

CleanMix is driven by annotations in `org.spongepowered.asm.mixin` and its subpackages.

## Mixin classes

| Annotation | Purpose |
|---|---|
| [`@Mixin`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixin/) | Makes a class a mixin and names its targets |
| [`@Pseudo`](/wiki/cleanroom-mod-development/cleanmix/annotation/pseudo/) | Targets a class that may not exist |
| [`@Debug`](/wiki/cleanroom-mod-development/cleanmix/annotation/debug/) | Exports or prints one mixin's result |
| [`@Implements` / `@Interface`](/wiki/cleanroom-mod-development/cleanmix/annotation/implements/) | Adds an interface to the target under a prefix |

## Members

| Annotation | Purpose |
|---|---|
| [`@Shadow`](/wiki/cleanroom-mod-development/cleanmix/annotation/shadow/) | Refers to a member the target already has |
| [`@Overwrite`](/wiki/cleanroom-mod-development/cleanmix/annotation/overwrite/) | Replaces a method body. Prefer [`@WrapMethod`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/wrap-method/) to run code around it. |
| [`@Unique`](/wiki/cleanroom-mod-development/cleanmix/annotation/unique/) | Adds a member that never replaces one |
| [`@Final`](/wiki/cleanroom-mod-development/cleanmix/annotation/final/) | Marks a shadow field as final, or a method as unreplaceable |
| [`@Mutable`](/wiki/cleanroom-mod-development/cleanmix/annotation/mutable/) | Allows writing a `final` field |
| [`@Intrinsic`](/wiki/cleanroom-mod-development/cleanmix/annotation/intrinsic/) | Controls merging of an interface method that calls the target's own |
| [`@SoftOverride`](/wiki/cleanroom-mod-development/cleanmix/annotation/soft-override/) | Overrides a method another mixin added to a parent |
| [`@Dynamic`](/wiki/cleanroom-mod-development/cleanmix/annotation/dynamic/) | Documents a target added at runtime |
| [`@Accessor`](/wiki/cleanroom-mod-development/cleanmix/annotation/accessor/) | Generates a getter or setter for a field |
| [`@Invoker`](/wiki/cleanroom-mod-development/cleanmix/annotation/invoker/) | Generates a call to a method or constructor |

## Injectors

| Annotation | Changes |
|---|---|
| [`@Inject`](/wiki/cleanroom-mod-development/cleanmix/annotation/inject/) | Runs a callback. Prefer [`@ModifyReturnValue`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/modify-return-value/) to adjust a result and [`@Local`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/local/) to capture locals. |
| [`@Redirect`](/wiki/cleanroom-mod-development/cleanmix/annotation/redirect/) | Replaces an operation. Prefer [`@WrapOperation`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/wrap-operation/) so other mods can wrap it too. |
| [`@ModifyArg`](/wiki/cleanroom-mod-development/cleanmix/annotation/modify-arg/) | One argument of a call |
| [`@ModifyArgs`](/wiki/cleanroom-mod-development/cleanmix/annotation/modify-args/) | Several arguments of a call |
| [`@ModifyConstant`](/wiki/cleanroom-mod-development/cleanmix/annotation/modify-constant/) | Changes a literal. Prefer [`@ModifyExpressionValue`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/modify-expression-value/) so changes can chain. |
| [`@ModifyVariable`](/wiki/cleanroom-mod-development/cleanmix/annotation/modify-variable/) | A local variable |
| [`@Break`](/wiki/cleanroom-mod-development/cleanmix/annotation/break/) | Leaves a loop |
| [`@Continue`](/wiki/cleanroom-mod-development/cleanmix/annotation/continue/) | Skips to a loop's next iteration |

## Injector helpers

| Annotation | Purpose |
|---|---|
| [`@At`](/wiki/cleanroom-mod-development/cleanmix/annotation/at/) | Where to inject |
| [`@Slice`](/wiki/cleanroom-mod-development/cleanmix/annotation/slice/) | Narrows where `@At` searches |
| [`@Desc`](/wiki/cleanroom-mod-development/cleanmix/annotation/desc/) | A member reference built from class literals |
| [`@Coerce`](/wiki/cleanroom-mod-development/cleanmix/annotation/coerce/) | Accepts a supertype for a parameter or return |
| [`@Group`](/wiki/cleanroom-mod-development/cleanmix/annotation/group/) | Checks the total number of successful injections |
| [`@Surrogate`](/wiki/cleanroom-mod-development/cleanmix/annotation/surrogate/) | A second handler signature |

## CleanMix

| Annotation | Purpose |
|---|---|
| [`@Compatibility`](/wiki/cleanroom-mod-development/cleanmix/compatibility/) | Pins a mixin to an older CleanMix behaviour |

## MixinExtras

[MixinExtras](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/) ships with Cleanroom. Prefer its injectors when several mods might change the same operation. For example, two mods can each adjust a return value by building on the result they receive.

| Annotation | When to use it |
|---|---|
| [`@WrapOperation`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/wrap-operation/) | Run code around a call, field access or other operation |
| [`@WrapWithCondition`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/wrap-with-condition/) | Skip a `void` call or field write when a condition fails |
| [`@WrapMethod`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/wrap-method/) | Run code around a whole method, for example to time it |
| [`@ModifyExpressionValue`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/modify-expression-value/) | Adjust a constant, field read or expression result |
| [`@ModifyReceiver`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/modify-receiver/) | Change which object receives a call or field access |
| [`@ModifyReturnValue`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/modify-return-value/) | Adjust the value a method returns |
| [`@Local`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/local/) | Read or write a local variable from a handler |
| [`@Share`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/share/) | Pass a value between handlers during one method call |
| [`@Cancellable`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/cancellable/) | Cancel the enclosing method from a compatible injector |
| [`@Expression`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/expressions/#expression) | Match a Java-like pattern such as `this.fallDistance > 0.0` |
| [`@Definition`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/expressions/#definition) | Tell a pattern which field, method, type or local a name refers to |

See [how to enable expressions](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/expressions/#enabling-expressions) and the [expression language reference](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/expression-language/) for the syntax.
