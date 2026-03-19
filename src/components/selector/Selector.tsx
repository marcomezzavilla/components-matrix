import { clsx } from 'clsx'
import iconDefault from './assets/icon.svg'
import chevronRight from './assets/chevron-right.svg'

export type SelectorState = 'default' | 'error'

interface SelectorProps {
  state?: SelectorState
  icon?: string
  label?: string
  description?: string
  helpText?: string
  disabled?: boolean
  onClick?: () => void
}

export function Selector({
  state = 'default',
  icon = iconDefault,
  label = 'Label',
  description = 'Lorem',
  helpText,
  disabled,
  onClick,
}: SelectorProps) {
  const isError = state === 'error'

  return (
    <div className="flex w-full max-w-96 flex-col gap-1 font-display">
      <button
        type="button"
        className={clsx(
          'flex w-full max-w-96 cursor-pointer items-center gap-3 rounded-sm px-4 py-3 shadow-lg transition-colors',
          'hover:bg-gray-50',
          'active:bg-gray-100',
          'focus-visible:ring-blueberry-50 focus-visible:ring-2 focus-visible:outline-none',
          isError ? 'border-error-800 border bg-white' : 'bg-white',
        )}
        disabled={disabled}
        aria-disabled={disabled || undefined}
        onClick={onClick}
      >
        <img
          className={clsx(
            'size-8 shrink-0 rounded-sm',
            disabled && 'opacity-45',
          )}
          src={icon}
          alt=""
        />
        <div className="flex min-w-0 flex-1 flex-col text-left">
          <p
            className={clsx(
              'text-sm font-semibold',
              disabled ? 'text-gray-500' : 'text-black',
            )}
          >
            {label}
          </p>
          <p
            className={clsx(
              'text-xs',
              disabled ? 'text-gray-500' : 'text-gray-600',
            )}
          >
            {description}
          </p>
        </div>
        <img
          className={clsx('size-4 shrink-0', disabled && 'opacity-45')}
          src={chevronRight}
          alt=""
        />
      </button>
      {isError && (
        <p className="text-error-1000 px-1 text-xs">
          {helpText ?? 'Oops, an error occurred'}
        </p>
      )}
    </div>
  )
}
