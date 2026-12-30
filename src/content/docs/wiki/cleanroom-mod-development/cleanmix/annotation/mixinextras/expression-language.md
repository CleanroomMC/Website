---
title: "Expression Language"
description: "CleanMix 0.12.0 for Minecraft 1.12.2. The syntax of @Expression strings."
---

These examples show the patterns you put inside [`@Expression`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/expressions/) strings. Every name except `this` and built-ins needs an [`@Definition`](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/expressions/#definition).

## Literals

```txt
'hello'   // String
'x'       // String or char
23, 0xFF  // int or long
1.5       // float or double
true      // boolean, also matches 1
null
```

## Operators

```txt
-x   ~x                        // ~x also matches x ^ -1
a * b   a / b   a % b
a + b   a - b
a << b  a >> b  a >>> b
a & b   a ^ b   a | b         // bitwise only, no && or ||
a == b  a != b  a < b  a <= b  a > b  a >= b
```

:::caution[Comparisons]
A comparison must be the outermost operation. Except for `float` and `double`, it also matches its inverse.
:::

## Variables and fields

```txt
someLocal                       // read a local
someLocal = value               // write a local
STATIC_FIELD                    // read a static field, no class prefix
STATIC_FIELD = value            // write a static field
x.someField                     // read a field
x.someField = value             // write a field
array.length                    // built in
```

## Calls

```txt
x.someMethod(a, b)
staticMethod(a)                 // no class prefix
```

## Wildcards

```txt
?                               // any expression
x.?                             // any field
x.?(a)                          // any method with one argument
```

## Arrays

```txt
array[index]
array[index] = value
new SomeType[] { a, b }
new SomeType[length]
new SomeType[3][4]
```

## Types

```txt
(SomeType) x                    // primitive casts like (float) x are built in
x instanceof SomeType
new SomeType(a, b)
```

## Method references and lambdas

```txt
::someMethod                    // unbound, or a lambda that doesn't use this
receiver::someMethod            // bound
this::someLambda                // a lambda that uses this
SomeType::new
```

Lambdas are defined the same way as method references. Capturing locals doesn't change whether one is bound, only using `this` does.

## Statements

```txt
return x
throw x
```

## Targets

```txt
@(x.someMethod())               // the injector targets this part
```

See [Targeting part of an expression](/wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/expressions/#targeting-part-of-an-expression).
