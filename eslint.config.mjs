// eslint.config.mjs
import prettierPlugin from 'eslint-plugin-prettier'
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  // Base config: add Prettier plugin
  {
    plugins: { prettier: prettierPlugin },
    rules: {
      // Run Prettier as an ESLint rule and report issues as errors
      'prettier/prettier': ['error', { endOfLine: 'auto' }]
    }
  },
  // Override rules for TS/Vue/JS files
  {
    files: ['**/*.{ts,js,vue}'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': 'warn',
      // Allow single-word Vue component names
      'vue/multi-word-component-names': 'off',
      // Disable some Vue style rules in favor of Prettier
      'vue/html-self-closing': 'off',
      // In production, warn on console/debugger
      'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
      'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off'
    }
  }
)
