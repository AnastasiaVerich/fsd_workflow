// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook";

import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([globalIgnores(['dist']), {
  files: ['**/*.{ts,tsx}', "**/*.test.ts", "**/*.test.tsx"],
  extends: [
    js.configs.recommended,
    tseslint.configs.recommended,
    reactHooks.configs.flat.recommended,
    reactRefresh.configs.vite,
  ],
  languageOptions: {
    ecmaVersion: 2020,
    globals: {
      ...globals.browser,
    },
    parserOptions: {
      ecmaFeatures: {
        jsx: true,
      },
    },
  },
  // Добавляем общие правила линтинга
  rules: {
    'max-len': ['error', {
      code: 100, // максимальная длина строки
      ignoreUrls: true,
      ignoreStrings: true,
      ignoreTemplateLiterals: true,
    }],
    'indent': ['error', 4], // отступы 2 пробела
    'quotes': ['error', 'single'], // одинарные кавычки
    'semi': ['error', 'always'], // точка с запятой обязательна
    'comma-dangle': ['error', 'always-multiline'], // висящая запятая для многострочных
    'object-curly-spacing': ['error', 'always'], // пробелы внутри фигурных скобок
  },
}, ...storybook.configs["flat/recommended"]])