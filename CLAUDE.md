# Qonto DS Matrix

This project uses a definition-based approach to design system components.

## File conventions

Every component follows the same structure:

```
src/components/{name}/
  reference.png       ← Figma screenshot with all states (input for AI)
  definition.ts       ← template + states (design contract)
  {Name}.tsx          ← production React component (output)
  assets/             ← icons, images (optional)
```

Other key files:

```
src/engine/FromDefinition.tsx   ← renders definitions in Playground (do not modify)
src/index.css                   ← @theme block with all design tokens (source of truth)
src/Playground.tsx              ← visual matrix of all components
```

## Component definition format

Each component is a single `definition.ts` file with a **template** and either **states** or **variants**.

### Template

Plain HTML with `data-element` attributes. Contains the structure, base Tailwind classes, and default content.

### States only (simple components)

Use when the component has one visual style with different states (e.g. a selector, an input).

```ts
export const example = {
  template: `<div data-element="box" class="...base classes...">...</div>`,
  states: {
    default: { boxClass: '...' },
    hover:   { boxClass: '...' },
    disabled: { boxClass: '...', boxAttr: { 'aria-disabled': 'true' } },
  },
}
```

See `src/components/selector/definition.ts` for a complete reference.

### Variants × states (components with visual variations)

Use when the component has multiple visual styles, each with its own states (e.g. a button with primary/secondary variants).

Each variant contains its own full set of states:

```ts
export const button = {
  template: `<button data-element="button" class="...base classes...">...</button>`,
  variants: {
    primary: {
      default: { buttonClass: '...' },
      hover:   { buttonClass: '...' },
      disabled: { buttonClass: '...' },
    },
    secondary: {
      default: { buttonClass: '...' },
      hover:   { buttonClass: '...' },
      disabled: { buttonClass: '...' },
    },
  },
}
```

See `src/components/button/definition.ts` for a complete reference.

### Conditional rendering (`data-render`)

Elements that should only appear in specific states use `data-render="false"` in the template. The engine removes these elements unless a state overrides the attribute to `"true"` via `Attr`:

```ts
// Template: spinner hidden by default
template: `<div data-element="spinner" data-render="false" class="animate-spin">...</div>`

// Loading state: spinner shown
loading: { spinnerAttr: { 'data-render': 'true' } }
```

### Key naming convention

`{element}{Property}` where Property is one of:
- `Class` → CSS classes added to the element (merged with template)
- `Content` → text content (overrides template default)
- `Src` → src attribute (for img elements)
- `Attr` → HTML attributes object

## Constraints

When generating or editing definition files:

1. **Only use Tailwind classes that map to tokens defined in `@theme` in `src/index.css`.** Do not guess — if a token doesn't exist, don't use it.
2. **Never hardcode hex values or use default Tailwind colors** (no `bg-red-500`, no `#FF0000`)
3. **States inherit from `default`** — the engine merges each state with `default`, so non-default states only need the properties that change. If a state is identical to `default`, use an empty object `{}`
4. **Follow the naming convention** — `{element}{Property}` with Property being Class, Content, Src, or Attr
5. **Use semantic HTML elements in templates** — use `<input>`, `<button>`, `<a>`, etc. instead of generic `<div>` or `<p>` tags. Use `Attr` to control native attributes (`placeholder`, `value`, `disabled`, `readonly`, etc.)

## Generating a definition from Figma

When asked to create a definition for a component:

1. Read `src/components/{name}/reference.png` for the visual reference
2. Read `src/components/selector/definition.ts` as format example (states only)
3. Read `src/components/button/definition.ts` as format example (variants × states)
4. Read `@theme` in `src/index.css` for available tokens
5. Generate `src/components/{name}/definition.ts`

## Generating a React component from a definition

When asked to create a React component from a definition:

1. Read `src/components/{name}/definition.ts`
2. Create `src/components/{name}/{Name}.tsx`

Rules for the React component:
- Use `clsx` for conditional class composition
- Base classes from the template are always applied
- Variant/state-specific classes use conditionals (`variant === 'primary' && '...'`)
- If the definition has variants, the component should accept both `variant` and `state` props
- Default content from the template becomes the default prop value
- Elements that only have content in certain states should render conditionally
- Attributes from `*Attr` entries should be applied conditionally based on state
- Export the state and variant types alongside the component

### Pseudo-class mapping

Some definition states correspond to browser pseudo-classes. When generating the React component, map these states to Tailwind prefixes instead of prop-driven logic:

| Definition state | Tailwind prefix | Notes |
|-----------------|----------------|-------|
| `hover` | `hover:` | |
| `pressed` | `active:` | |
| `focus` | `focus-visible:` | Prefer `focus-visible` over `focus` for keyboard accessibility |
| `disabled` | `disabled:` | Also set `disabled` HTML attribute |

States that remain prop-driven (no pseudo-class equivalent): `loading`, `error`, `readOnly`, and any custom state.

Example — a button's default + hover + focus classes combined:
```tsx
<button className={clsx(
  // default
  'bg-black text-white border-transparent',
  // hover (browser-native)
  'hover:bg-black',
  // focus (browser-native)
  'focus-visible:ring-2 focus-visible:ring-blueberry-50',
  // disabled (browser-native)
  'disabled:opacity-45 disabled:pointer-events-none',
)}>
```

The definition file stays unchanged — all states remain explicit for Playground rendering. The mapping only applies when generating the production React component.

## Validation

After generating a definition:
1. Import it in `src/Playground.tsx`
2. Check every state renders correctly
3. Use "Show code" to inspect the generated HTML
4. Compare visually with `reference.png`

In `src/pages/` test pages can use either `Component` from the engine (to render a specific definition state statically) or the production React component (to test real browser interactions like hover and focus).
