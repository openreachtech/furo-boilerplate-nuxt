import {
  default as openreachtechConfig,
  coreRuleOptionHash,
} from '@openreachtech/eslint-config'

import importPluginConfig from './eslint/plugin-import.js'
import vuePluginConfig from './eslint/plugin-vue.js'

export default [
  ...openreachtechConfig,

  {
    ignores: [
      '**/.nuxt/**',
      '**/.output/**',
      '**/dist/**',
      '**/node_modules/**',
    ],
  },

  {
    files: [
      'tests/**/*.js',
    ],
    rules: {
      'no-restricted-syntax': [
        'error',
        // There are 0 or more rest parameters in the array
        // string | { selector: string, message: string }
        ...coreRuleOptionHash['no-restricted-syntax'].spreadOptions
          .filter(it => it.selector !== 'ClassDeclaration[superClass=null]:not(:has(MethodDefinition[kind=constructor])), ClassDeclaration[superClass=null]:has(MethodDefinition[kind=constructor]):not(:has(MethodDefinition[kind=constructor] AssignmentExpression[left.object.type=ThisExpression]))'), // Kick out `Do not declare static class`
      ],

      'jsdoc/require-jsdoc': 'off',
    },
  },

  // Turn off the rules temporarily.
  {
    rules: {
      '@stylistic/lines-around-comment': 'off',
    },
  },

  ...importPluginConfig,
  ...vuePluginConfig,
]
