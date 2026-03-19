import { clsx } from 'clsx'

export type InputState = 'default' | 'error' | 'readOnly'

interface InputProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    'readOnly' | 'children'
  > {
  state?: InputState
  label?: string
  helperText?: string
}

export function Input({
  state = 'default',
  label = 'Label',
  helperText,
  disabled,
  placeholder = 'Placeholder',
  className,
  ...props
}: InputProps) {
  return (
    <div className="flex flex-col gap-1 max-w-96 w-full font-display">
      <p
        className={clsx(
          'text-sm font-semibold text-black',
          disabled && 'text-gray-500',
        )}
      >
        {label}
      </p>
      <input
        placeholder={placeholder}
        disabled={disabled}
        readOnly={state === 'readOnly'}
        className={clsx(
          // base
          'bg-white rounded-sm px-3 py-2 text-sm transition-colors border outline-none cursor-text',
          // border color (mutually exclusive to avoid specificity conflicts)
          state === 'error' ? 'border-error-800' : 'border-gray-300',
          // focus (browser-native)
          'focus-visible:border-blueberry-900 focus-visible:ring-2 focus-visible:ring-blueberry-50',
          // disabled (browser-native)
          'disabled:bg-gray-100 disabled:border-gray-100 disabled:pointer-events-none disabled:cursor-default',
          // readOnly (prop-driven)
          state === 'readOnly' && 'bg-gray-100 cursor-default',
          className,
        )}
        {...props}
      />
      {state === 'error' && helperText && (
        <p className="px-1 text-xs text-error-1000">{helperText}</p>
      )}
    </div>
  )
}
