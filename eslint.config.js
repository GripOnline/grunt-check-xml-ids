'use strict';

const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  js.configs.recommended,
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 2015,
      sourceType: 'commonjs',
      globals: globals.node
    },
    rules: {
      curly: 'error',
      eqeqeq: ['error', 'always', { null: 'ignore' }],
      'new-cap': 'error',
      'no-caller': 'error',
      'no-cond-assign': 'off',
      'no-use-before-define': 'error',
      'wrap-iife': ['error', 'any']
    }
  }
];
