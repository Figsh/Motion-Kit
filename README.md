<p align="center">
  <img src="Assets/file_00000000f2208210873a978f0c522064.png" alt="Motion Kit logo" width="160">
</p>

# Motion Kit

Motion Kit is a reusable animation library for [FSCSS](https://fscss.onrender.com). It gives you ready-made helpers for entrance animations and hover effects, all customizable through CSS variables, so you never have to rewrite the same keyframes in a new project.

Version 0.1.0


<p align="center">
  <a href="https://motion-kit-17.vercel.app/">
    <strong>👉 Live Demo</strong>
  </a>
</p>
## Contents

- [Features](#features)
- [Requirements](#requirements)
- [Getting Started](#getting-started)
- [Example](#example)
- [Helper Reference](#helper-reference)
  - [xy-motion-root](#xy-motion-root)
  - [xy-fade-in](#xy-fade-in)
  - [xy-slide-up](#xy-slide-up)
  - [xy-hover-lift](#xy-hover-lift)
  - [xy-stagger](#xy-stagger)
- [Customization](#customization)
- [Troubleshooting](#troubleshooting)
- [Author](#author)

## Features

- Five reusable helpers: shared settings, fade in, slide up, hover lift and stagger.
- Duration, easing, distance and stagger delay are controlled with CSS custom properties.
- Import everything at once, or only the helpers you need.
- Compiles to plain CSS, with no JavaScript at runtime.
- Every helper name starts with `xy-`, so it won't clash with helpers from other FSCSS libraries.

| Helper | What it does |
| --- | --- |
| `xy-motion-root` | Defines the shared motion settings. |
| `xy-fade-in(selector)` | Fades the selected elements in. |
| `xy-slide-up(selector)` | Fades the selected elements in while sliding them up. |
| `xy-hover-lift(selector)` | Lifts the selected elements slightly on hover. |
| `xy-stagger(selector, n:8)` | Delays each child's animation a little more than the one before it. |

## Requirements

- FSCSS. Motion Kit has been tested with version 1.2.6.
- The `fscss` command-line tool to compile your files. You can install it with `npm install -g fscss`.

## Getting Started


# Motion Kit

Motion Kit is an FSCSS library of ready-made motion helpers. Import it into your project to start using them right away.

## Installation

Import the library directly into your FSCSS project:

​```fscss
@import((*) from motion-kit)
​```

## Usage

### Import everything

Use the wildcard to make all Motion Kit helpers available:

​```fscss
@import((*) from motion-kit)
​```

### Selective import

Import only the helpers you need to keep your project lean:

​```fscss
@import((motion-root, fade-in, hover-lift) from motion-kit)
​```

### 3. Apply the helpers

```fscss
@xy-fade-in(.box)
@xy-slide-up(.card)
@xy-hover-lift(.card)
@xy-stagger(.items > .card, 4)
```

Don't put a semicolon after a helper call. See [Troubleshooting](#troubleshooting) for why.

### 4. Write your HTML

Use the same class names you passed to the helpers:

```html
<div class="box">Fade In Box</div>

<div class="items">
    <div class="card">Card 1</div>
    <div class="card">Card 2</div>
    <div class="card">Card 3</div>
    <div class="card">Card 4</div>
</div>
```

### 5. Compile and link

```
fscss demo.fscss demo.css
```

```html
<link rel="stylesheet" href="demo.css">
```

### Importing only what you need

If you only want some of the helpers, import them by name. In that case you also have to register the shared variables and the keyframes yourself:

```fscss
@import((
    xy-motion-root,
    xy-fade-in-keyframes,
    xy-fade-in,
    xy-slide-up-keyframes,
    xy-slide-up
) from motion-kit)

:root {
    @xy-motion-root()
}

@xy-fade-in-keyframes()
@xy-slide-up-keyframes()

@xy-fade-in(.box)
@xy-slide-up(.card)
```

Each animation helper has a matching `-keyframes` helper (`xy-fade-in` and `xy-fade-in-keyframes`, `xy-slide-up` and `xy-slide-up-keyframes`). Import and call both. `xy-hover-lift` and `xy-stagger` don't need keyframes.

## Example

The screenshot below shows Motion Kit running in a browser.

![Motion Kit demo](Assets/Screenshot_20261215-233620.jpg)

The FSCSS behind it:

```fscss
@import((*) from motion-kit)

@xy-fade-in(.box)
@xy-slide-up(.card)
@xy-hover-lift(.card)
@xy-stagger(.items > .card, 4)
```

The cards slide up one after another, and each one lifts when you hover over it.

## Helper Reference

### xy-motion-root

```fscss
:root {
    @xy-motion-root()
}
```

Defines the shared settings that every other helper reads:

```css
:root {
    --motion-duration: 300ms;
    --motion-ease: cubic-bezier(0.2, 0.8, 0.2, 1);
    --motion-distance: 1rem;
    --motion-stagger-delay: 80ms;
}
```

A wildcard import already does this for you. You only call it yourself when you import helpers by name, and it has to go inside `:root`.

### xy-fade-in

```fscss
@xy-fade-in(.element)
```

Fades the selected elements from transparent to fully visible. The speed comes from `--motion-duration` and the easing from `--motion-ease`.

### xy-slide-up

```fscss
@xy-slide-up(.element)
```

Fades the selected elements in while moving them up from below. They start `--motion-distance` lower than their final position.

### xy-hover-lift

```fscss
@xy-hover-lift(.element)
```

Raises the element by half of `--motion-distance` when the pointer is over it, and lowers it again smoothly when the pointer leaves. It works on the same element as `xy-slide-up`.

### xy-stagger

```fscss
@xy-stagger(.items > .card, 4)
```

Gives each child a longer animation delay than the one before it. The second argument is how many child positions to generate, and it defaults to `8` if you leave it out.

- The first child waits one `--motion-stagger-delay`, the second waits two, and so on.
- Stagger only sets delays, so use it together with an animation helper such as `xy-slide-up` or `xy-fade-in`.
- Delays follow each element's position among its siblings. Put the elements you want to stagger inside their own container.

## Customization

Change the shared settings in your own stylesheet:

```css
:root {
    --motion-duration: 500ms;
    --motion-ease: ease-in-out;
    --motion-distance: 2rem;
    --motion-stagger-delay: 120ms;
}
```

Load your stylesheet after the compiled Motion Kit CSS, so your values take priority.

To change the duration of a single element, set `--mk-duration` on it:

```css
.element {
    --mk-duration: 600ms;
}
```

## Troubleshooting

### Some animations don't run, and the compiled CSS has lines containing only a semicolon

**Cause:** Helper calls must not end with `;`. The semicolon is copied into the output, and browsers then ignore the next CSS rule.

**Fix:** Remove the trailing semicolon from the helper call.

### The compiler says a helper is "undefined for import"

**Cause:** The helper name doesn't match the library exactly.

**Fix:** Check that the name, including the `xy-` prefix, is identical in both the import list and the call:

```fscss
@import((xy-fade-in, xy-hover-lift) from motion-kit)
```

## Author

Developed by [Ebele](https://github.com/ebele-4a-reason).

[View Motion Kit on GitHub](https://github.com/ebele-4a-reason/motion-kit)
