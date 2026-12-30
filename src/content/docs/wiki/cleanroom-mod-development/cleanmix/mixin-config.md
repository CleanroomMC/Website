---
title: "Mixin Config"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. A mixin config is a JSON file, conventionally mixins.<modid>.json, at the root of your resources."
---

A mixin config is a JSON file, conventionally `mixins.<modid>.json`, at the root of your resources. It lists your mixins and how to apply them. [Register it](/wiki/cleanroom-mod-development/cleanmix/registering-mixins/) so CleanMix loads it.

```json title="mixins.examplemod.json"
{
    "package": "com.example.examplemod.mixin",
    "refmap": "mixins.examplemod.refmap.json",
    "mixins": [
        "EntityLivingBaseMixin"
    ],
    "client": [
        "client.GuiScreenMixin"
    ],
    "server": [
        "server.DedicatedServerMixin"
    ]
}
```

Put a mixin that touches a client class such as `GuiScreen` in `client`. A dedicated server never loads that list. A mixin for server logic that also runs in singleplayer belongs in `mixins` if its target exists on both physical sides.

## Fields

| Field | Type | Default | Purpose |
|---|---|---|---|
| `package` | `String` | required | Package holding every mixin in this config. CleanMix refuses to load classes from it directly |
| `mixins` | `String[]` | | Mixins for both sides, relative to `package` |
| `client` | `String[]` | | Mixins for the client only |
| `server` | `String[]` | | Mixins for the dedicated server only |
| `refmap` | `String` | | The refmap the annotation processor generates |
| `required` | `boolean` | `false` | Fail the game when a mixin in this config fails. `-Dmixin.env.ignoreRequired=true` overrides it |
| `priority` | `int` | `1000` | Order of this config among configs, lowest first |
| `mixinPriority` | `int` | `1000` | Default [`@Mixin` priority](/wiki/cleanroom-mod-development/cleanmix/annotation/mixin/#arguments) for this config's mixins |
| `verbose` | `boolean` | `false` | Log application at `INFO` instead of `DEBUG` |
| `plugin` | `String` | | An [`IMixinConfigPlugin`](/wiki/cleanroom-mod-development/cleanmix/config-plugin/) class |
| `setSourceFile` | `boolean` | `false` | Copy the mixin's source file name onto the target, so stack traces point at your mixin |
| `compatibilityLevel` | `String` | | Java level the mixins need, such as `JAVA_8` |
| `minVersion` | `String` | | Minimum CleanMix subsystem version. CleanMix 0.12.0 reports `0.8.7`. See [compatibility versions](/wiki/cleanroom-mod-development/cleanmix/compatibility/) |
| `requiredFeatures` | `String[]` | | `MixinEnvironment.Feature`s that must be present |
| `target` | `String` | | Restricts the config to a phase, such as `"@env(DEFAULT)"` |
| `parent` | `String` | | Another config to inherit `priority`, `injectors`, `overwrites`, `setSourceFile` and `verbose` from |
| `refmapWrapper` | `String` | | Class that wraps the refmap remapper, for tooling |
| `injectors` | `Object` | | See below |
| `overwrites` | `Object` | | See below |
| `mixinextras` | `Object` | | Needed for [Expressions](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/expressions/#enabling-expressions) only |

### `injectors`

| Field | Type | Default | Purpose |
|---|---|---|---|
| `defaultRequire` | `int` | `0` | Default `require` for every injector. `1` makes a missed injection an error |
| `defaultGroup` | `String` | `"default"` | Default [`@Group`](/wiki/cleanroom-mod-development/cleanmix/annotation/group/) |
| `namespace` | `String` | | Namespace for the custom points below |
| `injectionPoints` | `String[]` | | Custom `InjectionPoint` classes for [`@At`](/wiki/cleanroom-mod-development/cleanmix/annotation/at/) |
| `dynamicSelectors` | `String[]` | | Custom dynamic selector classes |
| `maxShiftBy` | `int` | `0` | Limit for [`@At#by`](/wiki/cleanroom-mod-development/cleanmix/annotation/at/#shifting), capped at 5 |

### `overwrites`

| Field | Type | Default | Purpose |
|---|---|---|---|
| `conformVisibility` | `boolean` | `true` | Widen an `@Overwrite` declared less visible than its target |
| `requireAnnotations` | `boolean` | `false` | Demand `@Overwrite` on every overwriting method |

## Recipes

```json title="Strict while developing"
{
    "package": "com.example.examplemod.mixin",
    "refmap": "mixins.examplemod.refmap.json",
    "required": true,
    "verbose": true,
    "injectors": {
        "defaultRequire": 1
    },
    "mixins": [
        "EntityLivingBaseMixin"
    ]
}
```

```jsonc title="Shared parent"
// mixins.examplemod.json
{
    "package": "com.example.examplemod.mixin",
    "refmap": "mixins.examplemod.refmap.json",
    "priority": 1200
}

// mixins.examplemod.compat.json
{
    "package": "com.example.examplemod.mixin.compat",
    "refmap": "mixins.examplemod.refmap.json",
    "parent": "mixins.examplemod.json",
    "mixins": [
        "OtherModMixin"
    ]
}
```

:::tip
`defaultRequire: 1` turns every typo in an `@At` into an error that names the injector. Keep it on while you develop.
:::
