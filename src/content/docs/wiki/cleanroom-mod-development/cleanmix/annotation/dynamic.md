---
title: "@Dynamic"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @Dynamic documents a member whose target doesn't exist in the original class, because something adds it at runtime."
---

`@Dynamic` documents a member whose target doesn't exist in the original class, because something adds it at runtime. It changes nothing about how the mixin applies.

```java title="Description"
@Dynamic("addedByUpstream() is added at runtime by OtherMod")
@Inject(method = "addedByUpstream", at = @At("HEAD"))
private void onAddedByUpstream(CallbackInfo ci) { }
```

```java title="Link to the mixin"
@Dynamic(mixin = UpstreamMixin.class)
@Inject(method = "addedByUpstream", at = @At("HEAD"))
private void onAddedByUpstream(CallbackInfo ci) { }
```

It still pays off.

- Readers learn why the target looks missing.
- IDE plugins stop flagging the target.
- The description appears in the error if the injection fails.

:::tip[Handlers of other mixins]
A handler is renamed when it merges, so `method = "onTick"` won't find another mixin's handler. Select it with [`@Merged`](/wiki/cleanroom-mod-development/cleanmix/target-selectors/#methods-from-other-mixins) instead.

```java wrap
@Dynamic("onTick is merged by OtherMod's com.othermod.mixin.TargetMixin")
@Inject(method = "@Merged(com.othermod.mixin.TargetMixin::onTick)", at = @At("HEAD"))
private void beforeOtherTick(CallbackInfo ci) { }
```
:::

:::tip
Keep the description short. When the upstream mixin isn't on your classpath, put its full name in `value` so people can search for it.
:::

## Arguments

| Argument | Type | Default | Purpose |
|---|---|---|---|
| `value` | `String` | `""` | Why the target doesn't exist in the original class |
| `mixin` | `Class` | `void.class` | The mixin that adds the target, when it's on your classpath |
