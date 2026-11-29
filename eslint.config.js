import js from '@eslint/js'
import eslintConfigPrettier from 'eslint-config-prettier'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  {
    ignores: [
      'dist',
      'node_modules',
      'coverage',
      'playwright-report',
      'test-results',
      '.yarn',
      // Ported vitrina generator; linted as opaque browser script.
      'src/shared/ui/sprite/engine/pixelSprites.js',
      // OpenAPI codegen output.
      'src/shared/api/generated/schema.d.ts',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      globals: {
        ...globals.browser,
        ...globals.es2022,
      },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
      'no-restricted-syntax': [
        'error',
        {
          selector: "JSXAttribute[name.name='dangerouslySetInnerHTML']",
          message:
            'XSS risk: do not use dangerouslySetInnerHTML (see xss-hygiene rule).',
        },
        {
          selector:
            "AssignmentExpression[left.type='MemberExpression'][left.property.name='innerHTML']",
          message:
            'XSS risk: do not assign to innerHTML (see xss-hygiene rule).',
        },
        {
          selector:
            "CallExpression[callee.name='eval'], CallExpression[callee.object.name='document'][callee.property.name='write']",
          message:
            'XSS risk: do not use eval() or document.write (see xss-hygiene rule).',
        },
      ],
    },
  },
  {
    files: [
      '**/*.{test,spec}.{ts,tsx}',
      'e2e/**/*.{ts,tsx}',
      'src/test/**/*.{ts,tsx}',
    ],
    rules: {
      'react-refresh/only-export-components': 'off',
    },
  },
  {
    files: ['scripts/**/*.{js,mjs,cjs}'],
    languageOptions: {
      ecmaVersion: 2022,
      globals: {
        ...globals.node,
      },
    },
  },
  eslintConfigPrettier,
)
