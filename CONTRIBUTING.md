# Contributing to Motion Kit

## How to Contribute

### 1. Fork the repository

Open the [Motion Kit repository](https://github.com/ebele-4a-reason/Motion-Kit) and tap **Fork** at the top of the page. This creates your own copy of the project under your GitHub account.

### 2. Edit a file

In your fork, open the file you want to change and tap the pencil icon to edit it. You can also create a new file with **Add file**, then **Create new file**.

### 3. Commit your change

Write a short message that describes the change. When GitHub asks where to save it, choose **Create a new branch for this commit and start a pull request**.

### 4. Open a pull request

Tap **Create pull request**. Describe what you changed and why. For code changes, add a screenshot or a short note on how you tested it.

If you don't have a fork yet, GitHub can create one for you when you try to edit a file in this repository.

## Ways to Contribute

- Improve existing animation helpers.
- Fix bugs and unexpected behavior.
- Propose new animation helpers.
- Improve FSCSS compatibility.
- Add practical examples.
- Improve the documentation.

## Project Conventions

Please follow these rules so your changes work with the rest of the library.

- **Prefix every helper with `xy-`.** This keeps Motion Kit's names from clashing with other FSCSS libraries.
- **Pair animations with keyframes.** An animation helper such as `xy-fade-in` has a matching `xy-fade-in-keyframes`.
- **Keep parentheses out of parameter defaults.** FSCSS cannot import a helper whose `@define` line has a default like `duration: var(--motion-duration)`. Put fallbacks such as `var(--mk-duration, var(--motion-duration))` inside the helper's body instead.
- **Close every backtick block.** A missing closing backtick makes the helper fail to import.
- **Use `backwards` as the animation fill mode, not `both`.** With `both`, the finished animation overrides hover effects on the same element.
- **Write helper calls without a trailing semicolon** in code and examples. A semicolon ends up in the compiled CSS, and browsers then ignore the next rule.
- **Keep dependencies out.** Motion Kit compiles to plain CSS.

## Testing Changes

If you changed helper code, compile a test file that uses it before you open a pull request:

```bash
fscss test.fscss test.css
```

Then check the following:

1. The compiler prints no warnings, such as `undefined for import`.
2. No FSCSS syntax is left in the output. This command should print nothing:

   ```bash
   grep -n "@define\|@use\|@xy" test.css
   ```

3. Open the compiled CSS in a browser with a small HTML page and confirm that the animations run.
4. The existing helpers still work.

Documentation changes don't need testing.

## Reporting Issues

If you find a bug or have a feature request, open an issue from the **Issues** tab.

For a bug, please include:

- Your FSCSS version.
- The FSCSS code that causes the problem.
- The compiled CSS, or the warning you got.
- What you expected to happen, and what happened instead.

For a feature request, describe the effect you want and where you would use it.

## Contribution Guidelines

- Keep changes consistent with the existing project structure.
- Write clear, maintainable code.
- Keep documentation and examples up to date.
- If your change affects users, add a line to `CHANGELOG.md` and update the README.
- Make sure proposed changes fit Motion Kit's purpose: reusable animation helpers for FSCSS.
