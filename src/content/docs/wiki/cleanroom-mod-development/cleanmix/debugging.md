---
title: "Debugging"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. When a mixin misbehaves, look at the class after CleanMix changed it."
---

Export the transformed class and look for the call to your handler. If the call is there, check which branch runs. If it is missing, check the config and selector.

## Exporting classes

```txt
-Dmixin.debug.export=true
-Dmixin.debug.export.decompile=true
```

Each class is written to `.mixin.out` in the run directory when it loads. The second flag requests Java output if a supported decompiler is available.

To export only the class you're working on, put [`@Debug`](/wiki/cleanroom-mod-development/cleanmix/annotation/debug/) on your mixin.

```java
@Debug(export = true)
@Mixin(Target.class)
abstract class TargetMixin { }
```

:::danger
Remove `@Debug(export = true)` before you publish. It makes every player's game export that class.
:::

:::caution
With `@Debug` alone, the decompiler stays off. Set `mixin.debug.export.decompile=true` as well to get Java output.
:::

## Reading an exported class

Merged methods carry `@MixinMerged`, with the mixin's name and priority. Handlers are renamed on merge.

```txt
<prefix>$<id>$<modid>$<handlerName>
handler$abcdefgh000$examplemod$onTick
```

| Prefix | Injector |
|---|---|
| `handler` | [`@Inject`](/wiki/cleanroom-mod-development/cleanmix/annotation/inject/) |
| `redirect` | [`@Redirect`](/wiki/cleanroom-mod-development/cleanmix/annotation/redirect/) |
| `modify` | [`@ModifyArg`](/wiki/cleanroom-mod-development/cleanmix/annotation/modify-arg/) |
| `args` | [`@ModifyArgs`](/wiki/cleanroom-mod-development/cleanmix/annotation/modify-args/) |
| `localvar` | [`@ModifyVariable`](/wiki/cleanroom-mod-development/cleanmix/annotation/modify-variable/) |
| `constant` | [`@ModifyConstant`](/wiki/cleanroom-mod-development/cleanmix/annotation/modify-constant/) |
| `break` / `continue` | [`@Break`](/wiki/cleanroom-mod-development/cleanmix/annotation/break/) / [`@Continue`](/wiki/cleanroom-mod-development/cleanmix/annotation/continue/) |
| `wrapOperation` | [`@WrapOperation`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/wrap-operation/) |
| `wrapWithCondition` | [`@WrapWithCondition`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/wrap-with-condition/) |
| `wrapMethod` | [`@WrapMethod`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/wrap-method/) |
| `modifyExpressionValue` | [`@ModifyExpressionValue`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/modify-expression-value/) |
| `modifyReceiver` | [`@ModifyReceiver`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/modify-receiver/) |
| `modifyReturnValue` | [`@ModifyReturnValue`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/modify-return-value/) |

:::tip
To inject into another mixin's handler, select it with [`@Merged`](/wiki/cleanroom-mod-development/cleanmix/target-selectors/#methods-from-other-mixins). Generated names include a class identifier and a target index. The mod identifier is optional.
:::

| You see | It means |
|---|---|
| Your handler is merged but never called | Check the exported call site, its branch and whether the method runs |
| Your handler is missing | Check config registration, side, plugin and target class |

## Catching missed injections

By default, an injector can match zero instructions. Add this to your config to catch missing calls during development.

```json title="mixins.examplemod.json"
{
    "injectors": { "defaultRequire": 1 }
}
```

Or set `require = 1` on one injector. `-Dmixin.debug.countInjections=true` also checks each injector's `expect`.

## Properties

| Property | Effect |
|---|---|
| `mixin.debug` | Enables inherited debug options. Strict checks are separate |
| `mixin.debug.export` | Exports changed classes to `.mixin.out` |
| `mixin.debug.export.filter` | Exports only matching classes, with `*`, `**` and `?` |
| `mixin.debug.verbose` | Logs `DEBUG` messages at `INFO` |
| `mixin.debug.verify` | Runs ASM's verifier over changed classes |
| `mixin.debug.countInjections` | Checks `expect` on every injector |
| `mixin.dumpTargetOnFailure` | Dumps the target as CleanMix saw it when a mixin fails |

See [`MixinEnvironment`](/wiki/cleanroom-mod-development/cleanmix/mixin-environment/#options) for more options.

## Hotswap

CleanMix ships a Java agent that re-applies changed mixins in a running game.

```txt
-javaagent:/path/to/cleanmix.jar
```

Attach your debugger, rebuild the changed mixin and use your IDE's reload action to send the new bytecode to the running JVM.

:::caution
A stock JVM only reloads method bodies. Adding members or changing signatures needs a restart, or a JVM with enhanced class redefinition such as JetBrains Runtime with `-XX:+AllowEnhancedClassRedefinition`.
:::
