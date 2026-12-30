---
title: "Config Plugin"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. An IMixinConfigPlugin decides in code which mixins apply."
---

An `IMixinConfigPlugin` decides in code which mixins apply. The usual case is a mixin that should only apply when another mod is present.

```java title="ExampleMixinPlugin.java" wrap
public class ExampleMixinPlugin implements IMixinConfigPlugin {

    private boolean otherModPresent;

    @Override
    public void onLoad(String mixinPackage) {
        this.otherModPresent = ExampleMixinPlugin.class.getResource("/com/othermod/OtherMod.class") != null;
    }

    @Override
    public boolean shouldApplyMixin(String targetClassName, String mixinClassName) {
        return !mixinClassName.endsWith("OtherModMixin") || this.otherModPresent;
    }

}
```

```json title="mixins.examplemod.json"
{
    "package": "com.example.examplemod.mixin",
    "plugin": "com.example.examplemod.mixin.ExampleMixinPlugin",
    "mixins": [
        "OtherModMixin"
    ]
}
```

Every method has a default, so override only what you need.

:::caution[Runs very early]
Like a coremod, the plugin runs before the game loads. Don't touch game classes or your mod's other classes from it.
:::

## Methods

| Method | Called | Use |
|---|---|---|
| `onLoad(String mixinPackage)` | Once, after the plugin is created | Detect optional dependencies |
| `getRefMapperConfig()` | When the config has no `refmap` | Return a refmap path, or `null` |
| `shouldApplyMixin(String target, String mixin)` | When CleanMix considers a target for a mixin | Return `false` to drop that target. A mixin with no targets left is skipped |
| `acceptTargets(Set<String> mine, Set<String> others)` | Once, after every config loads | Remove entries from `mine` to drop targets |
| `getMixins()` | After the config's own lists | Return extra mixin names, or `null` |
| `preApply(String, ClassNode, String, IMixinInfo)` | Before a mixin applies to a class | Inspect or edit the `ClassNode` |
| `postApply(String, ClassNode, String, IMixinInfo)` | After a mixin applies to a class | Inspect or edit the result |

:::tip
When the target class itself may not exist, [`@Pseudo`](/wiki/cleanroom-mod-development/cleanmix/annotation/pseudo/) is simpler than a plugin.
:::

:::tip
`onLoad` is also where you change or cancel another mod's mixins. See [Editing Foreign Mixins](/wiki/cleanroom-mod-development/cleanmix/mixin-edits/).
:::
