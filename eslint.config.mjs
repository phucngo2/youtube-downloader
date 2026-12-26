import tsConfig from '@electron-toolkit/eslint-config-ts'
import prettierConfig from '@electron-toolkit/eslint-config-prettier'
import react from 'eslint-plugin-react'

export default tsConfig.config(
  { ignores: ['**/node_modules', '**/dist', '**/out'] },
  ...tsConfig.configs.recommended,
  react.configs.flat.recommended,
  react.configs.flat['jsx-runtime'],
  prettierConfig,
  {
    // Props are typed with TypeScript, so prop-types validation is redundant
    files: ['**/*.{ts,tsx}'],
    rules: { 'react/prop-types': 'off' }
  }
)
