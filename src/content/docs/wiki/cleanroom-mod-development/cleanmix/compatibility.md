---
title: "Compatibility Versions"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. A compatibility level controls which CleanMix behaviours a mixin uses."
---

A compatibility level controls which CleanMix behaviours a mixin uses. CleanMix 0.12.0 uses `0.8.0` as its latest compatibility level. Several releases can share the same level.

## How the version is chosen

The annotation processor writes `cleanmix_version_compatibility.json` into your jar. It records the level for each mixin and any explicit member overrides. For example, the [starter mixin](/wiki/cleanroom-mod-development/cleanmix/#your-first-mixin) gets `0.8.0` when compiled with the 0.12.0 processor.

```json title="cleanmix_version_compatibility.json"
{
    "com.example.examplemod.mixin.TargetMixin": "0.8.0",
    "com.example.examplemod.mixin.OldMixin": "0.6.0",
    "com.example.examplemod.mixin.TargetMixin::onTick(Lorg/spongepowered/asm/mixin/injection/callback/CallbackInfo;)V": "0.6.0"
}
```

| Mixin built | Version used |
|---|---|
| With the CleanMix annotation processor | The processor's latest compatibility level, unless `@Compatibility` says otherwise |
| Without it, such as older mods | `0.1.0`, the baseline |

:::tip
You don't need to do anything to get the latest behaviour. Building against the current CleanMix with its annotation processor is enough.
:::

:::caution
A mixin built without the processor runs at `0.1.0`. Enum extensions and nested selectors won't work there, so check the processor actually runs in your build.
:::

## Pinning an older version

`@Compatibility` keeps a mixin, or one of its members, on an older version. Members override the class.

```java
@Compatibility("0.6.0")
@Mixin(Target.class)
abstract class TargetMixin {

    @Compatibility("0.1.0") // this injector keeps the baseline behaviour
    @Inject(method = "tick", at = @At("HEAD"))
    private void onTick(CallbackInfo ci) { }

}
```

Use it when an update changes how a selector or injection point resolves, and you need time to port.

## What changed

These are compatibility thresholds. CleanMix 0.12.0 also includes the [edit API](/wiki/cleanroom-mod-development/cleanmix/mixin-edits/) and [`@Merged`](/wiki/cleanroom-mod-development/cleanmix/target-selectors/#methods-from-other-mixins), available since 0.9.0 regardless of the selected threshold.

| Version | Changes |
|---|---|
| `0.1.0` | Baseline behaviour |
| `0.6.0` | [Enum extensions](/wiki/cleanroom-mod-development/cleanmix/enum-extensions/) are allowed. Injectors find their targets before mixin field initialisers are added to constructors, so those initialisers can't shift `@At` matches |
| `0.8.0` | [Nested target selectors](/wiki/cleanroom-mod-development/cleanmix/target-selectors/#lambdas-and-nested-selectors) like `"tick -> run"` select lambdas. Whitespace in selectors matters, since `->` needs a space on each side. A [`required`](/wiki/cleanroom-mod-development/cleanmix/mixin-config/#fields) config fails when a mixin's target class can't be found |

A mixin below the version a feature needs gets a clear error or warning that names the version, for example:

```txt
Enum extensions are not supported at the current compatibility version. ...CleanMix 0.6.0...
... specifies a nested target selector which is being ignored at the current compatibility version.
```

## Annotation

| Argument | Type | Purpose |
|---|---|---|
| `value` | `String` | CleanMix version in `major.minor.patch` form, such as `"0.6.0"`. Each part is at most `999` |

`@Compatibility` goes on a mixin class, method, constructor or field.
