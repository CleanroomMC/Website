---
title: "Injector Order"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. Every mixin for a class applies in one pass with fixed stages."
---

Every mixin for a class applies in one pass with fixed stages. The stages decide which handler runs first when several mods touch the same spot, and what each injector can see.

## Stages

1. **Merge.** Fields, methods, interfaces and [`@Overwrite`](/wiki/cleanroom-mod-development/cleanmix/annotation/overwrite/)s join the target.
2. **Find.** Every injector of every mixin resolves its `at`, `slice` and selectors. Nothing is injected yet, so `ordinal`s count against the merged, uninjected method.
3. **Initialisers.** For [compatibility version](/wiki/cleanroom-mod-development/cleanmix/compatibility/) 0.6.0 and later, field initialisers enter constructors here. Older mixins merge them before the search.
4. **Accessors.** [`@Accessor`](/wiki/cleanroom-mod-development/cleanmix/annotation/accessor/) and [`@Invoker`](/wiki/cleanroom-mod-development/cleanmix/annotation/invoker/) bodies are generated.
5. **Inject.** Injectors run grouped by `order`, lowest first. Inside a group, mixins run by [`priority`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixin/#arguments), lowest first, then in declaration order.
6. **Wrap.** MixinExtras' [`@WrapOperation`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/wrap-operation/), [`@WrapWithCondition`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/wrap-with-condition/), [`@ModifyExpressionValue`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/modify-expression-value/) and [`@WrapMethod`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/wrap-method/) apply after every other injector.

## Default orders

| Injector | `order` |
|---|---|
| [`@Inject`](/wiki/cleanroom-mod-development/cleanmix/annotation/inject/), [`@ModifyArg`](/wiki/cleanroom-mod-development/cleanmix/annotation/modify-arg/), [`@ModifyArgs`](/wiki/cleanroom-mod-development/cleanmix/annotation/modify-args/), [`@ModifyVariable`](/wiki/cleanroom-mod-development/cleanmix/annotation/modify-variable/), [`@Break`](/wiki/cleanroom-mod-development/cleanmix/annotation/break/), [`@Continue`](/wiki/cleanroom-mod-development/cleanmix/annotation/continue/) | `1000` |
| [`@Redirect`](/wiki/cleanroom-mod-development/cleanmix/annotation/redirect/), [`@ModifyConstant`](/wiki/cleanroom-mod-development/cleanmix/annotation/modify-constant/) | `10000` |
| MixinExtras wrappers | After all of the above |

Named values from `InjectionInfo.InjectorOrder` are `EARLY = 0`, `DEFAULT = 1000`, `LATE = 2000`, `REDIRECT = 10000` and `AFTER_REDIRECT = 20000`.

## Handlers on the same instruction

For two ordinary `@Inject` callbacks, each injector inserts its code right before the matched instruction. Code from a later injector lands between earlier code and the instruction, so it runs later.

```java title="FirstMixin.java"
@Mixin(value = Target.class, priority = 900)
abstract class FirstMixin {

    @Inject(method = "tick", at = @At("HEAD"))
    private void first(CallbackInfo ci) { }

}
```

```java title="SecondMixin.java"
@Mixin(value = Target.class, priority = 1100)
abstract class SecondMixin {

    @Inject(method = "tick", at = @At("HEAD"))
    private void second(CallbackInfo ci) { }

}
```

```java title="Result" ins={2,3}
public void tick() {
    this.first(new CallbackInfo("tick", false));  // priority 900, applied first
    this.second(new CallbackInfo("tick", false)); // priority 1100
    // original body
}
```

`order` moves a single injector without touching the rest of the mixin.

```java wrap
@Inject(method = "tick", at = @At("HEAD"), order = 500)
private void beforeDefaultHandlers(CallbackInfo ci) { }
```

## Break and Continue

[`@Break`](/wiki/cleanroom-mod-development/cleanmix/annotation/break/) and [`@Continue`](/wiki/cleanroom-mod-development/cleanmix/annotation/continue/) jump past part of a loop. Code other injectors put there doesn't run on the jump path, so the result depends on which side applied first.

| Applied first | What happens |
|---|---|
| The other injector | The jump would skip its code, so `@Break`/`@Continue` backs off and logs a warning. `require` turns that into an error |
| `@Break`/`@Continue` | Code the other injector adds later is skipped on the jump path, without a warning |

```java title="OtherModMixin.java" wrap
@Mixin(value = Target.class, priority = 900)
abstract class OtherModMixin {

    @Inject(method = "renderAll", at = @At(value = "INVOKE", target = "Lcom/example/Target;render(I)V"))
    private void onRender(CallbackInfo ci) { }

}
```

```java title="YourMixin.java" wrap
@Mixin(Target.class)
abstract class YourMixin {

    @Continue(method = "renderAll", at = @At(value = "INVOKE", target = "Lcom/example/Target;prepare(I)V"))
    private boolean skipHidden() { return true; }

}
```

With the default injection count, CleanMix skips the jump. With `require = 1` or `defaultRequire: 1`, the missed injection fails the count check.

```txt title="Log"
[CleanMix/WARN] @Continue in Target::renderAll did not apply because its jump would skip
the call to handler$abcdefgh000$othermod$onRender that another injector added.
Lower its order to apply it first and skip that code anyway
```

```java title="Fixed" wrap
// Applies before the other mod's @Inject, so the jump skips its callback
@Continue(method = "renderAll", at = @At(value = "INVOKE", target = "Lcom/example/Target;prepare(I)V"), order = 900)
private boolean skipHidden() { return true; }
```

:::tip[Pick deliberately]
Keep the default order when skipping someone else's code would surprise them. Lower the order when your jump should win regardless.
:::

:::caution
Two of your own jumps in one loop count as each other's code too. Give them explicit `order`s so the result doesn't depend on declaration order.
:::
