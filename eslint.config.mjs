// Linting con ESLint: reglas recomendadas de JavaScript, de React, de los hooks y de accesibilidad (jsx-a11y),
// y los nombres globales propios de cada entorno (navegador, Node, Jest y Cypress).
import js from '@eslint/js'
import react from 'eslint-plugin-react'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import reactHooks from 'eslint-plugin-react-hooks'
import cypress from 'eslint-plugin-cypress'
import globals from 'globals'

export default [
  // Carpetas generadas y el archivo que crea MSW
  { ignores: ['dist/', 'coverage/', 'public/mockServiceWorker.js'] },

  js.configs.recommended,

  // Regla de ejemplo de la guía: los comentarios comienzan con mayúscula
  { rules: { 'capitalized-comments': ['error', 'always', { ignoreConsecutiveComments: true }] } },

  // Aplicación (se ejecuta en el navegador)
  {
    files: ['src/**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { 'react-hooks': reactHooks },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'error',
    },
  },

  // Reglas de React y de accesibilidad para los componentes
  { ...react.configs.flat.recommended, files: ['src/**/*.{js,jsx}'], settings: { react: { version: '19' } } },
  { ...react.configs.flat['jsx-runtime'], files: ['src/**/*.{js,jsx}'] },
  { ...jsxA11y.flatConfigs.recommended, files: ['src/**/*.{js,jsx}'] },
  // React 19 ya no revisa PropTypes: las propiedades se documentan con JSDoc
  { files: ['src/**/*.{js,jsx}'], rules: { 'react/prop-types': 'off' } },

  // Pruebas unitarias y de integración, y su código de apoyo
  {
    files: ['src/**/*.test.{js,jsx}', 'src/setupTests.js', 'src/utilidadesPrueba.jsx', 'src/mocks/server.js'],
    languageOptions: { globals: { ...globals.browser, ...globals.jest, ...globals.node } },
  },

  // Pruebas E2E
  { ...cypress.configs.recommended, files: ['cypress/**/*.js'] },

  // Archivos de configuración (se ejecutan en Node)
  {
    files: ['cypress.config.js', 'babel.config.cjs'],
    languageOptions: { sourceType: 'commonjs', globals: globals.node },
  },
  {
    files: ['*.mjs'],
    languageOptions: { sourceType: 'module', globals: globals.node },
  },
]
