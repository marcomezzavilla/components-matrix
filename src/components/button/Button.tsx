import { clsx } from 'clsx'

import spinnerBlack from './assets/spinner.svg'
import spinnerWhite from './assets/spinner-white.svg'

const Spinner = ({ variant }: { variant: ButtonVariant }) => (
  <img
    className="size-3 animate-spin"
    src={variant === 'primary' ? spinnerWhite : spinnerBlack}
    alt=""
  />
)

export type ButtonVariant = 'primary' | 'secondary'
export type ButtonState = 'default' | 'loading'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  state?: ButtonState
  label?: string
}

export function Button({
  variant = 'primary',
  state = 'default',
  label = 'Click me',
  className,
  disabled,
  ...props
}: ButtonProps) {
  const isLoading = state === 'loading'

  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center gap-2 rounded-sm border px-4 py-2.5 font-display text-sm font-medium whitespace-nowrap transition-colors',
        'focus-visible:ring-2 focus-visible:ring-blueberry-50 focus-visible:outline-none',
        'disabled:pointer-events-none disabled:opacity-45',
        variant === 'primary' && [
          'cursor-pointer border-transparent bg-black text-white',
          'hover:bg-black',
          'active:bg-black',
        ],
        variant === 'secondary' && [
          'cursor-pointer border-black bg-transparent text-black',
          'hover:bg-black/5',
          'active:bg-black/15',
        ],
        isLoading && 'pointer-events-none opacity-45',
        className,
      )}
      disabled={disabled}
      aria-disabled={disabled || undefined}
      {...props}
    >
      <span>{label}</span>
      {isLoading && <Spinner variant={variant} />}
    </button>
  )
}
