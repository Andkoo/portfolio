/** @type {import('prettier').Config & import('prettier-plugin-tailwindcss').PluginOptions} */
const config = {
  plugins: [
    'prettier-plugin-multiline-arrays',
    'prettier-plugin-tailwindcss',
  ],
  semi: false,
  singleQuote: true,
  trailingComma: 'es5',
  multilineArraysWrapThreshold: 0,
  tailwindPreserveWhitespace: true,
}

export default config
