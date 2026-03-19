export const selector = {
  template: `
    <div data-element="root" class="flex flex-col gap-1 max-w-96 w-full font-display">
      <div data-element="box" class="flex items-center gap-3 rounded-sm px-4 py-3 transition-colors shadow-lg">
        <img data-element="icon" class="size-8 shrink-0 rounded-sm" src="/src/components/selector/assets/icon.svg" alt="" />
        <div class="flex flex-col min-w-0 flex-1">
          <p data-element="label" class="text-sm font-semibold text-black">Label</p>
          <p data-element="description" class="text-xs text-gray-600">Lorem</p>
        </div>
        <img data-element="chevron" class="size-4 shrink-0" src="/src/components/selector/assets/chevron-right.svg" alt="" />
      </div>
      <p data-element="help" class="px-1 text-xs" data-render="false"></p>
    </div>
  `,

  states: {
    default: {
      boxClass: 'bg-white cursor-pointer',
    },
    focus: {
      boxClass: 'bg-white ring-2 ring-blueberry-50 cursor-pointer',
    },
    hover: {
      boxClass: 'bg-gray-50 cursor-pointer',
    },
    pressed: {
      boxClass: 'bg-gray-100 cursor-pointer',
    },
    disabled: {
      boxClass: 'bg-white pointer-events-none',
      boxAttr: { 'aria-disabled': 'true' },
      iconClass: 'opacity-45',
      labelClass: 'text-gray-500',
      descriptionClass: 'text-gray-500',
      chevronClass: 'opacity-45',
    },
    error: {
      boxClass: 'border border-error-800 bg-white cursor-pointer',
      helpContent: 'Oops, an error occurred',
      helpClass: 'text-error-1000',
      helpAttr: { 'data-render': 'true' },
    },
  },
}
