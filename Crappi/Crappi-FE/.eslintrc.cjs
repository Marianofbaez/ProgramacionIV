/* eslint-env node */
require('@vue/eslint-config-prettier')

module.exports = {
  root: true,
  extends: [
    'plugin:vue/vue3-recommended',
    'prettier'
  ],
  parserOptions: {
    ecmaVersion: 'latest'
  },
  rules: {
    'vue/multi-word-component-names': 'off'
  }
}



