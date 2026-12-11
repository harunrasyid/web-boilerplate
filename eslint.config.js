// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook";

import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'
import unusedImports from 'eslint-plugin-unused-imports'

export default defineConfig([globalIgnores(['dist']), {
  files: ['**/*.{ts,tsx}'],
  ignores: [
    'src/shared/components/ui/**',
    'src/shared/lib/**',
  ],

  languageOptions: {
    ecmaVersion: 2020,
    globals: globals.browser,
    parser: tseslint.parser,
  },

  plugins: {
    '@typescript-eslint': tseslint.plugin,
    'react-hooks': reactHooks,
    'react-refresh': reactRefresh,
    'unused-imports': unusedImports,
  },

  rules: {
    // Base rules
    ...js.configs.recommended.rules,
    ...tseslint.configs.recommended.rules,

    // React hooks
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',

    // React refresh
    'react-refresh/only-export-components': 'warn',

    // Unused import/vars
    'unused-imports/no-unused-imports': 'error',
    'unused-imports/no-unused-vars': [
      'error',
      {
        vars: 'all',
        varsIgnorePattern: '^_',
        args: 'after-used',
        argsIgnorePattern: '^_',
      },
    ],

    // Typescript
    '@typescript-eslint/no-explicit-any': 'error',

    // Warnings
    'no-console': 'warn',

    // Disable base conflicting rules
    'no-unused-vars': 'off',
    '@typescript-eslint/no-unused-vars': 'off',
  },
}, ...storybook.configs["flat/recommended"]])
