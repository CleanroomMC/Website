---
title: "MixinEnvironment"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. MixinEnvironment holds CleanMix's runtime state and its debug options."
---

`MixinEnvironment` holds CleanMix's runtime state and its debug options. Most mods never touch it. It helps in config plugins, connectors and diagnostics.

```java wrap
MixinEnvironment env = MixinEnvironment.getCurrentEnvironment();

if (env.getOption(MixinEnvironment.Option.DEBUG_VERBOSE)) {
    LOGGER.info("CleanMix subsystem {} at {}", env.getVersion(), MixinEnvironment.getCompatibilityLevel());
}
```

## Methods

| Method | Returns |
|---|---|
| `static getCurrentEnvironment()` | The environment for the current phase |
| `static getDefaultEnvironment()` | The `DEFAULT` phase environment |
| `static getCompatibilityLevel()` | The Java level CleanMix runs at |
| `getOption(Option)` | A boolean option |
| `getOptionValue(Option)` | An option's raw string |
| `getOption(Option, E)` | An option parsed as an enum, or the default |
| `getObfuscationContext()` | The active refmap context, such as `"searge"` |
| `getVersion()` | The CleanMix subsystem version, `0.8.7` for CleanMix 0.12.0 |

## Options

Each `Option` is a system property under `mixin.`. Set them as JVM arguments.

```groovy title="build.gradle"
runClient {
    jvmArgs "-Dmixin.debug.export=true", "-Dmixin.debug.verbose=true"
}
```

| Option | Property | Effect |
|---|---|---|
| `DEBUG_ALL` | `mixin.debug` | Enables inherited debug options. Strict checks are separate |
| `DEBUG_EXPORT` | `mixin.debug.export` | Exports changed classes to `.mixin.out` |
| `DEBUG_EXPORT_FILTER` | `mixin.debug.export.filter` | Exports only matching classes |
| `DEBUG_EXPORT_DECOMPILE` | `mixin.debug.export.decompile` | Decompiles exported classes |
| `DEBUG_VERBOSE` | `mixin.debug.verbose` | Logs `DEBUG` messages at `INFO` |
| `DEBUG_VERIFY` | `mixin.debug.verify` | Runs ASM's verifier over changed classes |
| `DEBUG_INJECTORS` | `mixin.debug.countInjections` | Checks `expect` on every injector |
| `DUMP_TARGET_ON_FAILURE` | `mixin.dumpTargetOnFailure` | Dumps the target when a mixin fails |
| `CHECK_IMPLEMENTS` | `mixin.checks.interfaces` | Checks that added interfaces are fully implemented |
| `IGNORE_REQUIRED` | `mixin.env.ignoreRequired` | Ignores every config's `required` |
| `DISABLE_REFMAP` | `mixin.env.disableRefMap` | Skips refmaps, for environments with no obfuscation |
| `HOT_SWAP` | `mixin.hotSwap` | Enables hotswap support with the [agent](/wiki/cleanroom-mod-development/cleanmix/debugging/#hotswap) |

:::tip
[`@Debug`](/wiki/cleanroom-mod-development/cleanmix/annotation/debug/) turns export or printing on for one mixin without a global flag.
:::
