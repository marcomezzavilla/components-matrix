type StateEntry = Record<string, string | Record<string, string>>

// Definition without variants (like selector)
interface SimpleDefinition {
  template: string
  states: Record<string, StateEntry>
  variants?: undefined
}

// Definition with variants (like button)
interface VariantDefinition {
  template: string
  variants: Record<string, Record<string, StateEntry>>
  states?: undefined
}

export type Definition = SimpleDefinition | VariantDefinition

interface Props {
  definition: Definition
}

function parseKey(key: string): { element: string; property: string } {
  const match = key.match(/^([a-z]+)(Class|Content|Src|Attr)$/i)
  if (!match) return { element: key, property: 'class' }
  return {
    element: match[1].toLowerCase(),
    property: match[2].toLowerCase(),
  }
}

function mergeWithDefault(
  defaultState: StateEntry,
  state: StateEntry,
): StateEntry {
  const merged: StateEntry = { ...defaultState, ...state }
  for (const key of Object.keys(merged)) {
    const { property } = parseKey(key)
    if (
      property === 'attr' &&
      typeof defaultState[key] === 'object' &&
      typeof state[key] === 'object'
    ) {
      merged[key] = {
        ...(defaultState[key] as Record<string, string>),
        ...(state[key] as Record<string, string>),
      }
    }
  }
  return merged
}

function applyState(template: string, state: StateEntry): string {
  const parser = new DOMParser()
  const doc = parser.parseFromString(template, 'text/html')

  for (const [key, value] of Object.entries(state)) {
    const { element, property } = parseKey(key)
    const el = doc.querySelector(`[data-element="${element}"]`)
    if (!el) continue

    switch (property) {
      case 'class':
        el.setAttribute('class', (el.getAttribute('class') || '') + ' ' + value)
        break
      case 'content':
        el.textContent = value as string
        break
      case 'src':
        el.setAttribute('src', value as string)
        break
      case 'attr':
        if (typeof value === 'object') {
          for (const [attr, attrVal] of Object.entries(value)) {
            el.setAttribute(attr, attrVal)
          }
        }
        break
    }
  }

  // Remove elements with data-render="false" (not overridden to "true" by state)
  doc.querySelectorAll('[data-render="false"]').forEach((el) => el.remove())

  return doc.body.innerHTML
}

function StateCard({ name, html }: { name: string; html: string }) {
  return (
    <div>
      <p className="mb-2 text-xs text-gray-500">{name}</p>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  )
}

// Renders a single definition in a specific state (+ variant) — use in custom pages
export function Component({
  definition,
  state = 'default',
  variant,
}: {
  definition: Definition
  state?: string
  variant?: string
}) {
  let stateData: StateEntry | undefined
  let defaultState: StateEntry | undefined
  if (definition.variants && variant) {
    defaultState = definition.variants[variant]?.default
    stateData = definition.variants[variant]?.[state]
  } else if (definition.states) {
    defaultState = definition.states.default
    stateData = definition.states[state]
  }
  if (!stateData) return null
  const resolved =
    state !== 'default' && defaultState
      ? mergeWithDefault(defaultState, stateData)
      : stateData
  const html = applyState(definition.template, resolved)
  return <div dangerouslySetInnerHTML={{ __html: html }} />
}

// Renders all states (and variants if present) in a visual matrix
export function FromDefinition({ definition }: Props) {
  // With variants — grid per variant
  if (definition.variants) {
    const variantNames = Object.keys(definition.variants)
    // Get state names from first variant
    const stateNames = Object.keys(definition.variants[variantNames[0]])

    return (
      <div className="flex gap-12">
        {variantNames.map((variantName) => (
          <div key={variantName}>
            <h3 className="mb-4 text-lg capitalize">{variantName}</h3>
            <div className="space-y-4">
              {stateNames.map((stateName) => {
                const variantStates = definition.variants![variantName]
                const defaultState = variantStates.default
                const stateData = variantStates[stateName]
                const resolved =
                  stateName !== 'default' && defaultState
                    ? mergeWithDefault(defaultState, stateData)
                    : stateData
                const html = applyState(definition.template, resolved)
                return (
                  <StateCard
                    key={`${variantName}-${stateName}`}
                    name={stateName}
                    html={html}
                  />
                )
              })}
            </div>
          </div>
        ))}
      </div>
    )
  }

  // No variants — flat list
  const stateNames = Object.keys(definition.states)
  const defaultState = definition.states.default
  return (
    <div className="space-y-4">
      {stateNames.map((stateName) => {
        const stateData = definition.states[stateName]
        const resolved =
          stateName !== 'default' && defaultState
            ? mergeWithDefault(defaultState, stateData)
            : stateData
        const html = applyState(definition.template, resolved)
        return <StateCard key={stateName} name={stateName} html={html} />
      })}
    </div>
  )
}
