---
title: Alignment
seoTitle: "JSON Alignment - ModularUI"
description: "How to set alignment in ModularUI JSON files, by name or with x and y values."
---

Alignment is an object with an x and y component. Where 0.0 means start and 1.0 means end.

## Alignment by name

ModularUI has 9 default alignments.

- `top_left` or `tl`
- `top_center` or `tc`
- `top_right` or `tr`
- `center_left` or `cl`
- `center` or `c`
- `center_right` or `cr`
- `bottom_left` or `bl`
- `bottom_center` or `bc`
- `bottom_right` or `br`

<details class="cr-block cr-example" open>
<summary>Example</summary>

```json
{
  "alignment": "top_center"
}
```

</details>

You can also create a new alignment.

<details class="cr-block cr-example" open>
<summary>Example</summary>

```json
{
  "alignment": {
    "x": 0.3,
    "y": 0.6666666
  }
}
```

</details>
