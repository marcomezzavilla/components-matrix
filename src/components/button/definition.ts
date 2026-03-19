export const button = {
  template: `
    <button data-element="button" class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm text-sm font-medium transition-colors border whitespace-nowrap font-display">
      <span data-element="label">Click me</span>
      <img data-element="spinner" data-render="false" class="size-3 animate-spin" src="/src/components/button/assets/spinner.svg" alt="" />
    </button>
  `,

  variants: {
    primary: {
      default: {
        buttonClass: 'bg-black text-white border-transparent cursor-pointer',
      },
      hover: {},
      pressed: {},
      disabled: {
        buttonClass:
          'bg-black text-white border-transparent opacity-45 pointer-events-none',
        buttonAttr: { 'aria-disabled': 'true' },
      },
      focus: {
        buttonClass:
          'bg-black text-white border-transparent cursor-pointer ring-2 ring-blueberry-50',
      },
      loading: {
        buttonClass:
          'bg-black text-white border-transparent pointer-events-none opacity-45',
        spinnerSrc: '/src/components/button/assets/spinner-white.svg',
        spinnerAttr: { 'data-render': 'true' },
      },
    },
    secondary: {
      default: {
        buttonClass: 'bg-transparent text-black border-black cursor-pointer',
      },
      hover: {
        buttonClass: 'bg-black/5 text-black border-black cursor-pointer',
      },
      pressed: {
        buttonClass: 'bg-black/15 text-black border-black cursor-pointer',
      },
      disabled: {
        buttonClass:
          'bg-transparent text-black border-black opacity-45 pointer-events-none',
        buttonAttr: { 'aria-disabled': 'true' },
      },
      focus: {
        buttonClass:
          'bg-transparent text-black border-black cursor-pointer ring-2 ring-blueberry-50',
      },
      loading: {
        buttonClass:
          'bg-transparent text-black border-black opacity-45 pointer-events-none',
        spinnerAttr: { 'data-render': 'true' },
      },
    },
  },
}
