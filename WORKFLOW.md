# Rationale

## The problem

Translating a component from Figma to code isn't necessarily the hardest part. But managing states and variants consistently across components can get complex quickly, especially as the number of components grows and more people are involved.

## The idea

Instead of jumping straight into React components, I wanted an intermediate step that makes both code review and AI assistance easier to repeat.

The result is a **definition file**, a plain TypeScript object with two parts:

- An **HTML template** (the structure, base styles, and default content)
- A **states map** (only the things that change per state: a color, an opacity, an attribute)

If the component has variants (like a button with primary and secondary), each variant gets its own set of states. If it doesn't, the states sit at the top level.

The format follows some conventions (which are opinionated). The goal is readability and the ability to be written both by hand and with AI assistance.

## Why a definition file

In a traditional handoff, a designer delivers a Figma spec and a developer interprets it directly into a React component. Review happens at the end, on the full component, when fixing things is more expensive.

The definition separates two problems that are usually tangled together:

- **"Is the component visually correct?"** Answered by the definition + Playground, before any React code exists.
- **"Does the component work as a React component?"** Answered by generating from a contract that's already been validated.

This matters for developer experience in a few ways:

- **Less context switching.** You validate the visual output in the Playground without writing component logic. Once it looks right, the React generation is mostly mechanical.
- **Easier review.** A definition is a flat object; a designer or another developer can read `buttonClass: 'bg-primary-50'` in a PR and know whether it matches the spec, without checking out the branch.
- **Fewer round-trips.** Most visual bugs surface in the Playground, before the component is wired up. The feedback loop is shorter.

Tools like Storybook solve the problem of documenting and testing components that already exist. The definition targets the step before that — getting from a design to a correct first implementation, consistently and quickly.

## Where AI comes in

There are two points where AI acts as a facilitator. In both cases, the goal was to make the output reasonably consistent through the rules in `CLAUDE.md` and the way the project is structured.

### Generating the definition

You export a screenshot from Figma with all the component states visible, save it as `reference.png` in the component folder, and ask:

```
Create a definition for the button component.
Use src/components/button/reference.png as visual reference.
```

The project has a `CLAUDE.md` file that both Claude Code and Cursor read automatically. It contains the format, the available tokens, and the constraints. So anyone on the team gets the same AI behavior without writing custom prompts.

You can also write the definition by hand. For simple components it's about the same effort.

### Generating the React component

Once the definition looks correct, you ask the AI to generate a React component from it:

```
Read src/components/button/definition.ts.
Create a React component in src/components/button/Button.tsx.
```

The React component follows the project conventions: `clsx` for conditional classes, Tailwind pseudo-class prefixes, exported types. Since the definition is already validated in the Playground, the generated component typically needs minor adjustments rather than a rewrite.

## Output and validation

### Playground

The Playground takes any definition and renders all its states and variants in a visual grid. This makes it easy to spot errors by comparing each state with `reference.png` or the Figma boards, and it can also surface small inconsistencies in the design system itself (code makes them more explicit).

## How it scales

**New component:** create the folder, add the Figma screenshot, generate the definition, check it in the Playground, generate the React component. Same flow every time.

**Token update:** edit the `@theme` block in `src/index.css`. All components update through Tailwind. Visual check in the Playground.

**New team member:** read one definition file and you get the pattern. It's HTML and a flat object.

## Improvements

Some things I'd improve with more time:

- **Restrict Tailwind colors.** Right now the `@theme` block extends the default Tailwind palette. Ideally, it should replace it entirely (`--color-*: initial` for defaults) so that only the design system tokens are available. This would catch errors at build time: if someone uses `bg-red-500`, Tailwind simply wouldn't generate it.
- **Stronger engine.** The Playground engine is intentionally minimal. It could be extended to support interactive state toggling, side-by-side comparison with the Figma reference, diffing between definition versions, and better handling of complex component structures (slots, nested elements).
- **Visual regression testing.** Automated screenshot comparison between the Playground output and `reference.png` would catch regressions without manual checking.
- **Figma sync.** A plugin or script that reads Figma component properties and generates a definition skeleton would close the loop further, reducing the manual step of exporting and describing the screenshot.

## Notes on the design system

A few observations from working with the Figma file and translating it to code.

**Token naming.** Figma uses semantic color names (like `secondary` or `accent-low`) mapped to palette values (like `gray-300`). The same semantic name can point to different grays depending on whether it's applied to a border, background, or text: `secondary` for borders and `secondary` for content resolve to different values. This is expected in a layered token system, but it can be confusing when reading a spec without that context.

**Flat tokens in Tailwind.** In Tailwind v4, the `@theme` block defines tokens that are shared across `bg-*`, `border-*`, and `text-*` utilities. Rather than replicating the layered Figma structure (which would require separate token sets per property), I chose to flatten the tokens into a single namespace. This keeps the Tailwind setup simple and avoids fighting the framework. It's a pragmatic choice for this scope; a production system might benefit from a more structured mapping.

**Component naming in Figma.** The component and variant naming in the Figma file is clean and well-organized. A stricter convention that maps directly to state/variant names in code (e.g., `Button/Primary/Hover`) could reduce ambiguity during translation and make AI-assisted generation even more predictable.
