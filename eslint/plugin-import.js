import pluginImport from 'eslint-plugin-import'

export default [
  {
    files: [
      '**/*.{js,mjs,cjs,vue}',
    ],
    plugins: {
      import: pluginImport,
    },
    rules: {
      'import/no-relative-parent-imports': 'error',
      'import/order': [
        'error',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            [
              'parent',
              'sibling',
              'index',
            ],
            'object',
            'type',
          ],
          pathGroups: [
            {
              pattern: '{vue,pinia}',
              group: 'external',
              position: 'before',
            },
            {
              pattern: 'vue-router',
              group: 'external',
              position: 'before',
            },
            {
              pattern: '{#imports,#app,nuxt/app}',
              group: 'external',
              position: 'before',
            },
            {
              pattern: '#components',
              group: 'external',
              position: 'before',
            },
            {
              pattern: '~/**',
              group: 'internal',
            },
          ],
          pathGroupsExcludedImportTypes: [],
          distinctGroup: true,
          alphabetize: {
            order: 'asc',
            orderImportKind: 'asc',
            caseInsensitive: true,
          },
          'newlines-between': 'always',
        },
      ],
    },
  },
]
