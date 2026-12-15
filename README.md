
# Motion Kit

` Version: 0.1.0`

Motion Kit is an animation library built for FSCSS. It provides reusable helpers for adding animations and hover effects to elements without having to write the same CSS repeatedly.

The library currently includes fade-in, slide-up, hover-lift and stagger effects, along with a helper for shared motion settings.

---

### Quick Links

- "Features" (#features)
- "Requirements" (#requirements)
- "Installation and Usage" (#installation-and-usage)
- "Examples" (#examples)
- "Helper Reference" (#helper-reference)
  - "Motion Root" (#1-motion-root)
  - "Fade In" (#2-fade-in)
  - "Slide Up" (#3-slide-up)
  - "Hover Lift" (#4-hover-lift)
  - "Stagger" (#5-stagger)
- "CSS Customization" (#css-customization)

---

### Features

1. Motion Root

Provides shared settings for Motion Kit animations.

2. Fade In

Adds a fade-in animation to selected elements.

3. Slide Up

Animates selected elements as they move upward into view.

4. Hover Lift

Adds a lifting effect when an element is hovered over.

5. Stagger

Applies sequential delays to selected elements, allowing them to animate one after another.

---

Requirements

- FSCSS v1.2.4 or later.
- An environment where FSCSS can be compiled into CSS.

---

Installation and Usage

1. Import Motion Kit

Import Motion Kit into your FSCSS file:

@import((*) from motion-kit);

2. Apply the Helpers

After importing Motion Kit, you can use its available helpers on your selected elements.

@import((*) from motion-kit);

@xy-fade-in(.welcome);
@xy-slide-up(.hero);
@xy-hover-lift(.card);
@xy-stagger(.items .card, 3);

3. Create the HTML Structure

Create an HTML file containing the elements targeted by your animation helpers.

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Motion Kit Demo</title>
    <link rel="stylesheet" href="demo.css">
</head>
<body>

    <h1 class="welcome">Welcome to Motion Kit</h1>

    <section class="hero">
        <h2>Bring your elements to life</h2>
        <p>Explore reusable animation helpers.</p>
    </section>

    <div class="card">
        <h3>Hover Lift</h3>
        <p>Hover over this card to see the effect.</p>
    </div>

    <div class="items">
        <div class="card">First item</div>
        <div class="card">Second item</div>
        <div class="card">Third item</div>
    </div>

</body>
</html>

4. Compile to CSS

Compile your FSCSS file into a standard CSS file using the FSCSS CLI:

fscss demo.fscss demo.css

---

Examples

## Motion Kit Animation Demo

This example demonstrates how Motion Kit's animation helpers can be combined in a single page.

FSCSS

/* Import Motion Kit */
@import((*) from motion-kit);

/* Apply the helpers */
@xy-fade-in(.box);
@xy-slide-up(.card);
@xy-hover-lift(.card);
@xy-stagger(.items .card, 4);

HTML

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Motion Kit Test</title>
    <link rel="stylesheet" href="temp.css">

    <style>
        body {
            font-family: sans-serif;
            background: #0f172a;
            color: white;
            padding: 40px;
            display: flex;
            flex-direction: column;
            gap: 20px;
            align-items: center;
        }

        .box {
            width: 200px;
            height: 100px;
            background: #3b82f6;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
        }

        .items {
            display: flex;
            flex-direction: column;
            gap: 15px;
        }

        .card {
            width: 220px;
            height: 80px;
            background: #10b981;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
        }
    </style>
</head>
<body>

    <h1>Motion Kit Test</h1>

    <div class="box">Fade In Box</div>

    <div class="items">
        <div class="card">Card 1</div>
        <div class="card">Card 2</div>
        <div class="card">Card 3</div>
        <div class="card">Card 4</div>
    </div>

</body>
</html>

#### What this example demonstrates

- Fade In: Applies a fade-in animation to the box.
- Slide Up: Animates the cards as they move upward.
- Hover Lift: Adds a lifting effect when hovering over the cards.
- Stagger: Introduces sequential delays between the card animations.

Compile the FSCSS file

fscss demo.fscss temp.css

Demo Preview

"Motion Kit Demo" (assets/Screenshot_20261215-233620.jpg)

---

## Helper Reference

1. Motion Root

"xy-motion-root()" defines the shared CSS variables used by Motion Kit's animation helpers.

CSS Variables

Variable| Default Value
"--motion-duration"| "300ms"
"--motion-ease"| "cubic-bezier(0.2, 0.8, 0.2, 1)"
"--motion-distance"| "1rem"
"--motion-stagger-delay"| "80ms"

### Usage

@xy-motion-root();

The helper registers these variables on ":root" by default when the library is imported.

2. Fade In

"xy-fade-in(selector)" applies a fade-in animation to the selected elements.

Parameter

Parameter| Description
"selector"| The element or elements to animate.

Usage

@xy-fade-in(.element);

Custom Duration

You can override the default animation duration using the "--mk-duration" CSS variable.

.element {
    --mk-duration: 600ms;
}

3. Slide Up

"xy-slide-up(selector)" animates selected elements as they move upward into view.

### Parameter

Parameter| Description
"selector"| The element or elements to animate.

##### Usage

@xy-slide-up(.element);

The movement distance is controlled by "--motion-distance". The animation duration can be overridden using "--mk-duration".

4. Hover Lift

"xy-hover-lift(selector)" adds a lifting effect when the selected elements are hovered over.

Parameter

Parameter| Description
"selector"| The element or elements to apply the effect to.

Usage

@xy-hover-lift(.card);

The lifting distance is based on half of "--motion-distance". The transition duration can be overridden using "--mk-duration".

5. Stagger

"xy-stagger(selector, n:8)" applies sequential animation delays to selected elements.

Parameters

Parameter| Default| Description
"selector"| Required| The selector targeting the elements to stagger.
"n"| "8"| The number of child positions for which stagger delays are generated.

##### Usage

@xy-stagger(.items .card);

Custom Number of Elements

You can specify how many child positions to generate delays for.

@xy-stagger(.items .card, 5);

Stagger uses "--motion-stagger-delay" to calculate the delay for each child. It works alongside animation helpers such as "xy-fade-in()" and "xy-slide-up()".

---

##### CSS Customization

Motion Kit uses CSS custom properties to control its animation settings.

You can override the default values to adjust the behaviour of the animations.

:root {
    --motion-duration: 500ms;
    --motion-distance: 2rem;
    --motion-stagger-delay: 120ms;
    --motion-ease: ease-in-out;
}

You can also use "--mk-duration" on individual elements to override their animation or transition duration.

---

`Developer: Ebele`

`GitHub: "ebele-4a-reason" (https://github.com/ebele-4a-reason)`

`Repository: "Motion Kit" (https://github.com/ebele-4a-reason/motion-kit)`
