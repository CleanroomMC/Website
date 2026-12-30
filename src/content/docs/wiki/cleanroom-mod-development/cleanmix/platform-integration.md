---
title: "Platform Integration"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. Reuse transformed classes, supply metadata and support debugger reloads."
---

These hooks are for launcher and service authors. If you want to reload a mixin in your IDE, follow the [hotswap guide](/wiki/cleanroom-mod-development/cleanmix/debugging/#hotswap).

## Reuse a transformed class

A platform can cache the output of `IMixinTransformer` alongside the ordered names of the mixins that produced it. Supply a stable session ID ending in six hexadecimal digits through `ICleanMixinService.getMixinSessionId()`. The default implementation returns `null`, which disables replay.

After a successful transformation, collect the record once. The second call for the same transformation returns `null`.

```java title="Saving a result"
List<String> applied = transformer.takeReplayable(name);
if (applied != null) {
    cache.store(key, transformedBytes, applied);
}
```

An empty list means no mixins applied. Keep it so CleanMix can detect a newly applicable mixin later. A `null` record means you cannot reuse this result. For example, the transformation may have reported an error, used a synthetic class or run a plugin's `preApply` or `postApply` hook.

On the next launch, first check that the input bytes, mixin implementations, edits and transformation settings still match your cache key. Two builds of a mod can have the same mixin names and different code. The cache in these snippets belongs to the launcher.

```java title="Checking a cached result" wrap
if (cache.contains(key) && transformer.replayMixins(env, name, cache.mixins(key))) {
    return cache.bytes(key);
}
return transformer.transformClassBytes(name, name, inputBytes);
```

Replay checks the applicable mixins in order and validates them. On success CleanMix records the class as handled. If replay returns `false`, transform the original input. For example, a plugin may now enable an extra compatibility mixin.

## Supply class information

Implement these methods on `org.spongepowered.asm.service.clean.ICleanMixinService` when the platform already has the information. Use slash-separated names such as `com/example/Kiln` for metadata lookups.

| Hook | What to supply |
|---|---|
| `getClassMetadata(name)` | The class header after earlier transformers have run. Return `null` to let CleanMix read the bytecode. |
| `getClassMembers(name)` | The declared fields and methods when CleanMix requests them. Return `null` to fall back to bytecode. |
| `getStringInterner(source)` | A thread-safe function that returns an equal, pooled string. CleanMix keeps one function per source. The default leaves strings unchanged. |

## Reload a class

The agent calls `redefineClass(name, bytes)` with a binary name such as `com.example.Kiln`. When a developer changes the target, the debugger supplies the bytes. When a developer changes a mixin, the bytes are `null` and the platform can read the target again. Return the result of the platform's transformation steps, or return `null` to let the agent apply mixins alone.
