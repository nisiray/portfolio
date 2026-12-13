import js from '@eslint/js'
import ts from 'typescript-eslint'
import hooks from 'eslint-plugin-react-hooks'
import { defineConfig } from 'eslint/config'

export default defineConfig(
  { ignores: ['dist/**', 'ui-components/**', 'test-results/**'] },
  { files: ['**/*.{ts,tsx}'], extends: [js.configs.recommended, ts.configs.recommended] },
  { files: ['src/**/*.{ts,tsx}'], extends: [hooks.configs.flat.recommended] },
  { files: ['scripts/*.mjs', 'eslint.config.js'], extends: [js.configs.recommended],
    languageOptions: { globals: { console: 'readonly', process: 'readonly', URL: 'readonly' } } }
)
