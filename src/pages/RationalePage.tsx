export const title = 'Rationale'

const Section = ({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) => (
  <section className="space-y-3">
    <h2 className="text-lg font-semibold">{title}</h2>
    {children}
  </section>
)

export default function RationalePage() {
  return (
    <div
      className={`mx-auto max-w-6xl items-start gap-8 space-y-10 lg:grid lg:grid-cols-2 [&_code]:rounded [&_code]:bg-gray-100 [&_code]:px-1 [&_code]:py-0.5 [&_code]:text-xs [&_h3]:text-sm [&_h3]:font-semibold [&_li]:text-sm [&_ol]:list-inside [&_ol]:list-decimal [&_p]:text-sm [&_pre]:overflow-x-auto [&_pre]:rounded-sm [&_pre]:bg-gray-100 [&_pre]:px-4 [&_pre]:py-3 [&_pre]:text-xs [&_pre]:leading-relaxed [&_ul]:list-inside [&_ul]:list-disc`}
    >
      <aside className="sticky top-16 order-1 space-y-2 rounded-3xl bg-white px-6 py-5 shadow-2xl lg:top-24 lg:order-2">
        <h1 className="text-2xl font-semibold">Workflow</h1>
        <p>
          How this experimental mini-project turns Figma designs into validated
          React components, with an intermediate step that makes review easier
          and AI assistance more consistent.
        </p>
      </aside>

      <div className="max-w-2xl space-y-10">
        <header>
          <h1 className="text-2xl font-semibold">Rationale</h1>
        </header>

        <Section title="The problem">
          <p>
            Translating a component from Figma to code isn't necessarily the
            hardest part. But managing states and variants consistently across
            components can get complex quickly, especially as the number of
            components grows and more people are involved.
          </p>
        </Section>

        <Section title="The idea">
          <p>
            Instead of jumping straight into React components, there's an
            intermediate step: a <strong>definition file</strong>, a plain
            TypeScript object with two parts:
          </p>
          <ul>
            <li>
              An <strong>HTML template</strong> (the structure, base styles, and
              default content)
            </li>
            <li>
              A <strong>states map</strong> (only the things that change per
              state: a color, an opacity, an attribute)
            </li>
          </ul>
          <p>
            If the component has variants (like a button with primary and
            secondary), each variant gets its own set of states. If it doesn't,
            the states sit at the top level.
          </p>
        </Section>

        <Section title="Why a definition file">
          <p>
            In a traditional handoff, a designer delivers a Figma spec and a
            developer interprets it directly into a React component. Review
            happens at the end, on the full component, when fixing things is
            more expensive.
          </p>
          <p>The definition separates two problems that are usually tangled:</p>
          <ul>
            <li>
              <strong>Is the component visually correct?</strong> Answered by
              the definition + Playground, before any React code exists.
            </li>
            <li>
              <strong>Does the component work as a React component?</strong>
              &nbsp;Answered by generating from a contract that's already been
              validated.
            </li>
          </ul>
          <p>This matters for developer experience in a few ways:</p>
          <ul>
            <li>
              <strong>Less context switching.</strong> You validate the visual
              output in the Playground without writing component logic.
            </li>
            <li>
              <strong>Easier review.</strong> A definition is a flat object; a
              designer or another developer can read it in a PR and know whether
              it matches the spec.
            </li>
            <li>
              <strong>Fewer round-trips.</strong> Most visual bugs surface in
              the Playground, before the component is wired up.
            </li>
          </ul>
        </Section>

        <Section title="Where AI comes in">
          <p>
            There are two points where AI acts as a facilitator. In both cases,
            the goal is to make the output consistent through the rules in{' '}
            <code>CLAUDE.md</code> and the way the project is structured.
          </p>

          <h3>Generating the definition</h3>
          <p>
            Export a screenshot from Figma with all the component states
            visible, save it as <code>reference.png</code> in the component
            folder, and ask:
          </p>
          <pre>
            {`Create a definition for the button component.\nUse src/components/button/reference.png as visual reference.`}
          </pre>
          <p>
            The project has a <code>CLAUDE.md</code> file that both Claude Code
            and Cursor read automatically. It contains the format, the available
            tokens, and the constraints. So anyone on the team gets the same AI
            behavior without writing custom prompts.
          </p>

          <h3>Generating the React component</h3>
          <p>
            Once the definition looks correct in the Playground, ask the AI to
            generate a React component from it:
          </p>
          <pre>
            {`Read src/components/button/definition.ts.\nCreate a React component in src/components/button/Button.tsx.`}
          </pre>
          <p>
            Since the definition is already validated, the generated component
            typically needs minor adjustments rather than a rewrite.
          </p>
        </Section>

        <Section title="Output and validation">
          <p>
            The <strong>Playground</strong> takes any definition and renders all
            its states and variants in a visual grid. This makes it easy to spot
            errors by comparing each state with the Figma reference.
          </p>
        </Section>

        <Section title="How it scales">
          <ul>
            <li>
              <strong>New component:</strong> create the folder, add the Figma
              screenshot, generate the definition, check it in the Playground,
              generate the React component. Same flow every time.
            </li>
            <li>
              <strong>Token update:</strong> edit the <code>@theme</code> block
              in <code>src/index.css</code>. All components update through
              Tailwind.
            </li>
            <li>
              <strong>New team member:</strong> read one definition file and you
              get the pattern. It's HTML and a flat object.
            </li>
          </ul>
        </Section>

        <Section title="Improvements">
          <ul>
            <li>
              <strong>Restrict Tailwind colors.</strong> Replace the default
              palette entirely so only design system tokens are available,
              catching errors at build time.
            </li>
            <li>
              <strong>Stronger engine.</strong> Interactive state toggling,
              side-by-side Figma comparison, definition version diffing.
            </li>
            <li>
              <strong>Visual regression testing.</strong> Automated screenshot
              comparison between Playground output and{' '}
              <code>reference.png</code>.
            </li>
            <li>
              <strong>Figma sync.</strong> A plugin that reads Figma component
              properties and generates a definition skeleton.
            </li>
          </ul>
        </Section>

        <Section title="Notes on the design system">
          <p>
            <strong>Token naming.</strong> Figma uses semantic color names
            mapped to palette values. The same semantic name can point to
            different values depending on context (border, background, text).
            This is expected in a layered token system, but can be confusing
            without that context.
          </p>
          <p>
            <strong>Flat tokens in Tailwind.</strong> Rather than replicating
            the layered Figma structure, tokens are flattened into a single
            namespace. This keeps the Tailwind setup simple and avoids fighting
            the framework.
          </p>
          <p>
            <strong>Component naming in Figma.</strong> A stricter convention
            that maps directly to state/variant names in code (e.g.,{' '}
            <code>Button/Primary/Hover</code>) could reduce ambiguity and make
            AI-assisted generation even more predictable.
          </p>
        </Section>
      </div>
    </div>
  )
}
