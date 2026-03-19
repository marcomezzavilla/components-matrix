# Components Matrix

A definition-based approach to design system components. See [WORKFLOW.md](./WORKFLOW.md) for the full rationale.

## Setup

```bash
npm install
npm run dev
```

## Creating a new component

### 1. Create the folder

```
src/components/{name}/
```

### 2. Add the Figma reference

Export the component artboard from Figma as PNG and save it as:

```
src/components/{name}/reference.png
```

Include all states in a single screenshot.

### 3. Generate the definition

Open Claude Code or Cursor in the project root and run:

```
Create a definition for the {name} component.
Use src/components/{name}/reference.png as visual reference.
```

The AI reads `CLAUDE.md` automatically, which contains the format, constraints, and an existing example to follow. The output goes to `src/components/{name}/definition.ts`.

### 4. Verify in the Playground

Add the component to `src/Playground.tsx`, which will render a matrix of all states and, if present, all variants:

```tsx
import { newcomponent } from './components/{name}/definition'

<FromDefinition definition={newcomponent} />
```

Open the browser, compare each state with `reference.png` or the Figma boards. Fix any issues directly in the definition.

### 5. Generate the React component

Once the definition looks correct:

```
Read src/components/{name}/definition.ts.
Create a React component in src/components/{name}/{Name}.tsx.
Follow the prompt template in CLAUDE.md.
```

### 6. Use it

```tsx
import { Name } from './components/{name}/{Name}'

<Name state="default" />
<Name state="error" />
```

## File conventions

| File                              | Purpose                                                   |
| --------------------------------- | --------------------------------------------------------- |
| `components/{name}/reference.png` | Figma screenshot (all states)                             |
| `components/{name}/definition.ts` | Template + states (design contract)                       |
| `components/{name}/{Name}.tsx`    | Production React component                                |
| `components/{name}/assets/`       | Icons, images (optional)                                  |
| `index.css` (`@theme` block)      | Design tokens (single source of truth)                    |
| `engine/FromDefinition.tsx`       | Renders definitions in Playground (shared, do not modify) |
| `CLAUDE.md`                       | AI rules — constraints, format, prompt templates          |
