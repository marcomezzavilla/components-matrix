export const input = {
  template: `
    <div data-element="root" class="flex flex-col gap-1 max-w-96 w-full font-display">
      <p data-element="label" class="text-sm font-semibold text-black">Label</p>
      <input data-element="input" class="bg-white rounded-sm px-3 py-2 text-sm transition-colors border outline-none" placeholder="Placeholder" />
      <p data-element="helper" class="px-1 text-xs" data-render="false"></p>
    </div>
  `,

  states: {
    active: {
      inputClass:
        'bg-white border-blueberry-900 cursor-text ring-2 ring-blueberry-50',
    },
    filled: {
      inputClass: 'bg-white border-gray-300 cursor-text',
      inputAttr: { value: 'Text' },
    },
    filledActive: {
      inputClass:
        'bg-white border-blueberry-900 cursor-text ring-2 ring-blueberry-50',
      inputAttr: { value: 'Text' },
    },
    disabled: {
      inputClass: 'bg-gray-100 border-gray-100 pointer-events-none',
      inputAttr: { disabled: 'true' },
      labelClass: 'text-gray-500',
    },
    focus: {
      inputClass:
        'bg-white border-blueberry-900 cursor-text ring-2 ring-blueberry-50',
    },
    error: {
      inputClass: 'bg-white border-error-800 cursor-text',
      helperContent: 'Text-helper',
      helperClass: 'text-error-1000',
      helperAttr: { 'data-render': 'true' },
    },
    readOnly: {
      inputClass: 'bg-gray-100 border-gray-300',
      inputAttr: { value: 'Text', readonly: 'true' },
    },
    focusFilled: {
      inputClass:
        'bg-white border-blueberry-900 cursor-text ring-2 ring-blueberry-50',
      inputAttr: { value: 'Text' },
    },
  },
}
