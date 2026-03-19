import { Button } from '../components/button/Button'
import { Selector } from '../components/selector/Selector'
import { Input } from '../components/input/Input'

export const title = 'Components'

export default function ComponentsPage() {
  return (
    <div className="mx-auto max-w-6xl items-start gap-8 space-y-16 lg:grid lg:grid-cols-2">
      <aside className="sticky top-16 z-30 order-1 space-y-2 rounded-3xl bg-white px-6 py-5 shadow-2xl lg:top-24 lg:order-2">
        <h1 className="text-2xl font-semibold">Production Components</h1>
        <p className="text-sm">
          These are the production React components derived from each{' '}
          <code className="rounded bg-gray-100 px-1 py-0.5 text-xs">
            definition.ts
          </code>
          , following the patterns described in{' '}
          <code className="rounded bg-gray-100 px-1 py-0.5 text-xs">
            CLAUDE.md
          </code>{' '}
          to ensure consistency across the design system (
          <a
            href="https://github.com/marcomezzavilla/components-matrix/blob/main/src/components/selector/Selector.tsx"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            example
          </a>
          ).
        </p>
      </aside>

      <div className="space-y-16">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Input</h2>
          <Input />
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Button</h2>
          <div className="flex flex-wrap items-start gap-4">
            <Button variant="primary" label="Primary" />
            <Button variant="secondary" label="Secondary" />
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Selector</h2>
          <Selector />
        </section>
      </div>
    </div>
  )
}
