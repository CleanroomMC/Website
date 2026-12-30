---
title: "@Debug"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @Debug turns on export or printing for one mixin, without the global debug flags."
---

`@Debug` turns on export or printing for one mixin, without the global debug flags.

```java title="Export the class"
// Writes the changed target to .mixin.out
@Debug(export = true)
@Mixin(Target.class)
abstract class TargetMixin { }
```

```java title="Print one method"
// Prints the merged handler, only with -Dmixin.debug.verbose=true
@Debug(print = true)
@Inject(method = "tick", at = @At("HEAD"))
private void onTick(CallbackInfo ci) { }
```

:::danger
Remove `@Debug(export = true)` before you publish.
:::

:::caution
`export` alone doesn't decompile. Add `-Dmixin.debug.export.decompile=true` for Java output.
:::

## Arguments

| Argument | Type | Default | Purpose |
|---|---|---|---|
| `export` | `boolean` | `false` | Export the target class after applying. Classes only |
| `print` | `boolean` | `false` | Print the result's bytecode, with `mixin.debug.verbose` on |

See [Debugging](/wiki/cleanroom-mod-development/cleanmix/debugging/) for the rest of the toolbox.
