<div align="center">  <img src="Assets/file_00000000f2208210873a978f0c522064.png" alt="Motion Kit Logo" width="180">Motion Kit

Reusable animations for FSCSS

"Version" (https://img.shields.io/badge/version-0.1.0-38BDF8?style=flat-square)
"FSCSS" (https://img.shields.io/badge/built%20for-FSCSS-142B49?style=flat-square)

Motion Kit is an animation library built for FSCSS. It provides reusable helpers for adding animations and hover effects to elements without having to write the same CSS repeatedly.

"Features" (#features) · "Installation" (#installation-and-usage) · "Examples" (#examples) · "Helper Reference" (#helper-reference)

</div>---

Quick Links

Use these links to jump directly to a section.

- "Features" (#features)
- "Requirements" (#requirements)
- "Installation and Usage" (#installation-and-usage)
- "Examples" (#examples)
- "Helper Reference" (#helper-reference)
  - "Motion Root" (#motion-root)
  - "Fade In" (#fade-in)
  - "Slide Up" (#slide-up)
  - "Hover Lift" (#hover-lift)
  - "Stagger" (#stagger)
- "CSS Customization" (#css-customization)

---

Features

Motion Kit currently provides five helpers:

Helper| Description
"xy-motion-root()"| Defines shared motion variables.
"xy-fade-in(selector)"| Adds a fade-in animation to selected elements.
"xy-slide-up(selector)"| Makes selected elements slide upward into view.
"xy-hover-lift(selector)"| Adds a lifting effect when an element is hovered over.
"xy-stagger(selector, n:8)"| Adds sequential animation delays to selected child elements.

Requirements

- FSCSS v1.2.4 or later.
- An environment where FSCSS can be compiled into CSS.

Installation and Usage

1. Import Motion Kit

Import the library into your FSCSS file using the registry:

@import((*) from motion-kit);

2. Apply the helpers

Call the helpers on the elements you want to animate.

@xy-fade-in(.box);
@xy-slide-up(.card);
@xy-hover-lift(.card);
@xy-stagger(.items > .card, 4);

3. Add your HTML

Your HTML elements should use the selectors passed to the helpers.

<div class="box">Fade In Box</div>

<div class="items">
  <div class="card">Card 1</div>
  <div class="card">Card 2</div>
  <div class="card">Card 3</div>
  <div class="card">Card 4</div>
</div>

4. Compile your file

Use the FSCSS compiler:

fscss demo.fscss demo.css

Examples

The following screenshot shows Motion Kit running in a browser.

<div align="center">
  <img src="Screenshot_20261215-233620.jpg" alt="Motion Kit Demo Screenshot" width="90%">
  <p><em>Motion Kit demonstration</em></p>
</div>Example FSCSS

@import((*) from motion-kit);

@xy-fade-in(.box);

@xy-slide-up(.card);

@xy-hover-lift(.card);

@xy-stagger(.items > .card, 4);

The stagger helper adds delays to the four card elements. The cards also use the slide-up helper to provide the animation.

Helper Reference

Motion Root

@xy-motion-root();

Defines the shared variables used by Motion Kit:

:root {
  --motion-duration: 300ms;
  --motion-ease: cubic-bezier(0.2, 0.8, 0.2, 1);
  --motion-distance: 1rem;
  --motion-stagger-delay: 80ms;
}

Fade In

@xy-fade-in(.element);

Applies a fade-in animation to the selected element.

Slide Up

@xy-slide-up(.element);

Applies an animation that moves the selected element upward while it appears.

Hover Lift

@xy-hover-lift(.element);

Adds a hover effect that slightly lifts the selected element.

Stagger

@xy-stagger(.items > .card, 4);

Adds sequential animation delays to the selected child elements.

The second argument controls how many child positions are generated. If omitted, the default is "8".

Stagger controls animation delays; combine it with an animation helper such as "xy-slide-up()" or "xy-fade-in()" to animate the elements.

CSS Customization

Motion Kit uses CSS custom properties for shared animation settings.

You can change these values in your own CSS:

:root {
  --motion-duration: 500ms;
  --motion-ease: ease-in-out;
  --motion-distance: 2rem;
  --motion-stagger-delay: 120ms;
}

You can also override the animation duration for an individual element using "--mk-duration":

.element {
  --mk-duration: 600ms;
}

---

<div align="center">MOTION KIT

Built by "Ebele" (https://github.com/ebele-4a-reason)

"GitHub Repository" (https://github.com/ebele-4a-reason/motion-kit)

</div>
