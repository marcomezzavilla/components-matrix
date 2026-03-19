import { FromDefinition } from './engine/FromDefinition'
import { button } from './components/button/definition'
import { selector } from './components/selector/definition'
import { input } from './components/input/definition'

export function Playground() {
  return (
    <div className="mx-auto max-w-6xl items-start gap-8 space-y-16 lg:grid lg:grid-cols-2">
      <aside className="sticky top-16 z-30 order-1 space-y-2 rounded-3xl bg-white px-6 py-5 shadow-2xl lg:top-24 lg:order-2">
        <h1 className="text-2xl font-semibold">Component Matrix</h1>
        <p className="text-sm text-gray-600">
          Each component below renders every state described in its{' '}
          <code className="rounded bg-gray-100 px-1 py-0.5 text-xs">
            definition.ts
          </code>{' '}
          file. Use this page to verify that all states are rendered correctly
          before proceeding with the production implementation.
        </p>
      </aside>

      <div>
        <section className="mb-20">
          <h2 className="mb-4 text-2xl font-semibold">Input</h2>
          <FromDefinition definition={input} />
        </section>
        <section className="mb-20">
          <h2 className="mb-4 text-2xl font-semibold">Button</h2>
          <FromDefinition definition={button} />
        </section>
        <section className="mb-20">
          <h2 className="mb-4 text-2xl font-semibold">Selector</h2>
          <FromDefinition definition={selector} />
        </section>
      </div>
    </div>
  )
}
