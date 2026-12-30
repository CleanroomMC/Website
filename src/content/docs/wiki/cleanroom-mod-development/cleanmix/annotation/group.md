---
title: "@Group"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @Group checks the total number of successful injections across several handlers."
---

`@Group` checks the total number of successful injections across several handlers. Use it when you have alternatives and only one of them will match in a given environment.

```java
@Group(name = "onTick", min = 1, max = 1)
@Inject(method = "tick", at = @At("HEAD"), require = 0)
private void onTick(CallbackInfo ci) {
    ExampleMod.onTick();
}

@Group(name = "onTick", min = 1, max = 1)
@Inject(method = "tickLegacy", at = @At("HEAD"), require = 0)
private void onTickLegacy(CallbackInfo ci) {
    ExampleMod.onTick();
}
```

Each handler can miss on its own. The group fails if neither method exists or if both match. Remove `max = 1` if both should run.

## Arguments

| Argument | Type | Default | Purpose |
|---|---|---|---|
| `name` | `String` | `""` | Injectors with the same name count together |
| `min` | `int` | `-1` | Fewest successful injections across the group. The minimum defaults to one |
| `max` | `int` | `-1` | Most successful injections across the group. `-1` turns the check off |
