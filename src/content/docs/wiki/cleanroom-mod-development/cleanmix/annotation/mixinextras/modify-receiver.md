---
title: "@ModifyReceiver"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. @ModifyReceiver changes the object a call or field access runs on."
---

`@ModifyReceiver` changes the object a call or field access runs on.

```java title="Target.java"
public void moveThing(int newX) {
    this.primary.setX(newX);
}
```

```java title="TargetMixin.java" wrap
@ModifyReceiver(method = "moveThing", at = @At(value = "INVOKE", target = "Lcom/example/Thing;setX(I)V"))
private Thing useMirror(Thing receiver, int newX) {
    return ExampleMod.isMirrored() ? ExampleMod.getMirror(receiver) : receiver;
}
```

```java title="Result" {2}
public void moveThing(int newX) {
    this.useMirror(this.primary, newX).setX(newX);
}
```

## Handler signatures

The handler returns the receiver, and may take the target method's arguments at the end.

| Targeting | Handler |
|---|---|
| Instance call | `Owner handler(Owner receiver, <args>)` |
| `super.` call | `ThisClass handler(ThisClass receiver, <args>)` |
| Field read | `Owner handler(Owner receiver)` |
| Field write | `Owner handler(Owner receiver, T value)` |

:::caution
Return something built from `receiver`. Ignoring it throws away every other mod's change.
:::

## Arguments

| Argument | Type | Default | Purpose |
|---|---|---|---|
| `method` | `String[]` | required | [Target selectors](/wiki/cleanroom-mod-development/cleanmix/target-selectors/) |
| `at` | `At[]` | required | The call or field access |
| `slice` | `Slice[]` | `{}` | [`@Slice`](/wiki/cleanroom-mod-development/cleanmix/annotation/slice/)s that narrow `at` |
| `remap` / `require` / `expect` / `allow` | | | See [common injector arguments](/wiki/cleanroom-mod-development/cleanmix/annotation/inject/#common-injector-arguments) |
| `order` | `int` | `1000` | Order among modifiers of the same receiver |
