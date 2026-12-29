/**
 * Linting configuration for the component library.
 * @author Andrew Jarombek
 * @since 11/15/2019
 */

const { fixupConfigRules } = require('@eslint/compat');
const babelParser = require('@babel/eslint-parser');
const js = require('@eslint/js');
const globals = require('globals');
const prettier = require('eslint-plugin-prettier/recommended');
const react = require('eslint-plugin-react');
const reactHooks = require('eslint-plugin-react-hooks');

module.exports = [
  js.configs.recommended,
  // eslint-plugin-react 7 still calls context methods that ESLint 10 removed, which @eslint/compat adds back.
  ...fixupConfigRules(react.configs.flat.recommended),
  prettier,
  {
    languageOptions: {
      parser: babelParser,
      globals: { ...globals.browser, ...globals.node, ...globals.jest },
    },
    settings: {
      react: { version: 'detect' },
    },
    plugins: {
      'react-hooks': reactHooks,
    },
    rules: {
      'react/prop-types': 'off',
      'react/no-unescaped-entities': 'off',
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      'no-var': 'error',
      'prefer-const': 'error',
    },
  },
];
