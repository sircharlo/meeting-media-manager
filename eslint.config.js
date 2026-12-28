import { includeIgnoreFile } from '@eslint/config-helpers';
import js from '@eslint/js';
import pluginQuasar from '@quasar/app-vite/eslint';
import vitest from '@vitest/eslint-plugin';
import skipFormattingConfig from '@vue/eslint-config-prettier/skip-formatting';
import {
  defineConfigWithVueTs,
  vueTsConfigs,
} from '@vue/eslint-config-typescript';
import perfectionist from 'eslint-plugin-perfectionist';
import pluginVue from 'eslint-plugin-vue';
import globals from 'globals';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'upath';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const gitignorePath = resolve(__dirname, '.gitignore');

export default defineConfigWithVueTs([
  includeIgnoreFile(gitignorePath),
  {
    ignores: ['docs/.vitepress/dist/**/*', 'LICENSE.md', '.yarn/**/*'],
  },

  ...pluginQuasar.configs.recommended(),
  js.configs.recommended,

  // https://eslint.vuejs.org
  ...pluginVue.configs['flat/recommended'],

  // https://typescript-eslint.io/rules/
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.mts', '**/*.vue'],
    rules: {
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/default-param-last': 'error',
      '@typescript-eslint/method-signature-style': 'error',
      '@typescript-eslint/no-import-type-side-effects': 'error',
      '@typescript-eslint/no-loop-func': 'error',
      'default-param-last': 'off',
      'no-console': 'error',
      'no-loop-func': 'off',
    },
  },

  {
    files: ['docs/**/*.ts', 'test/**/*.ts'],
    rules: {
      'no-console': 'off',
    },
  },

  // https://github.com/vuejs/eslint-config-typescript
  // https://typescript-eslint.io/users/configs#recommended-configurations
  vueTsConfigs.strict,
  vueTsConfigs.stylistic,

  // https://typescript-eslint.io/rules/
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.mts', '**/*.vue'],
    rules: {
      // Turn off the recommended rules that you don't need.
    },
  },

  perfectionist.configs['recommended-natural'],

  {
    languageOptions: {
      ecmaVersion: 'latest',
      globals: {
        ...globals.browser,
        ...globals.node, // SSR, Electron, config files
        browser: 'readonly', // bex related
        Capacitor: 'readonly',
        chrome: 'readonly', // bex related
        cordova: 'readonly',
        ga: 'readonly', // Google Analytics
        process: 'readonly', // process.env.*
      },

      sourceType: 'module',
    },

    rules: {
      // https://eslint.org/docs/latest/rules/
      'array-callback-return': 'error',
      'no-constant-binary-expression': 'error',
      'no-constructor-return': 'error',
      'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'off',
      'no-duplicate-imports': 'error',
      'no-new-native-nonconstructor': 'error',
      'no-promise-executor-return': 'error',
      'no-self-compare': 'error',
      'no-template-curly-in-string': 'error',
      'no-unmodified-loop-condition': 'error',
      'no-unreachable-loop': 'error',
      'prefer-promise-reject-errors': 'off',

      // https://eslint.vuejs.org/rules/
      'vue/attributes-order': ['error', { alphabetical: true }],
      'vue/block-lang': ['error', { script: { lang: 'ts' } }],
      'vue/block-order': 'error',
      'vue/component-api-style': ['error', ['script-setup']],
      'vue/define-props-declaration': 'error',
      'vue/enforce-style-attribute': 'error',
      'vue/no-boolean-default': 'error',
      'vue/prefer-true-attribute-shorthand': 'error',
    },
  },

  {
    files: ['test/vitest/**', '**/__tests__/**'],
    plugins: { vitest },
    rules: {
      // Pinia v4 defers plugins registered via pinia.use() until the pinia
      // is installed into an app, so a bare createPinia() + pinia.use() in a
      // unit test silently no-ops the plugin and masks persistence bugs.
      'local/no-bare-pinia-use': 'error',
      ...vitest.configs.recommended.rules,
    },
  },

  {
    files: ['src-electron/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '**/src/**',
                '!**/src/types',
                '!**/src/types/**',
                '!**/src/constants',
                '!**/src/constants/**',
                '!**/src/shared',
                '!**/src/shared/**',
              ],
              message:
                'Electron main process should not import from "src/" as it may include renderer-specific dependencies. Use "src/types", "src/constants", or move shared logic to a common directory.',
            },
          ],
        },
      ],
    },
  },

  {
    files: ['src/**/*.ts', 'src/**/*.vue'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['**/src-electron/**'],
              message:
                'Renderer process should not import from "src-electron/"',
            },
          ],
        },
      ],
    },
  },

  {
    files: ['src/**/*.ts', 'src/**/*.vue'],
    ignores: ['**/__tests__/**'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          message:
            "Only a problem with the meeting's own media may fail a day: use updateFetchedMeetingDayStatus (src/helpers/jw-media.ts). Anything else goes through applyDayExtra (src/helpers/day-extras.ts) or catches its own errors.",
          selector:
            'AssignmentExpression[left.property.name="status"] Literal[value="error"]',
        },
      ],
    },
  },

  {
    files: ['src-electron/**/*.ts'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          message:
            'Emojis are not allowed in log() calls in the Electron main or preload processes.',
          selector: String.raw`CallExpression[callee.name="log"] > Literal[value=/\p{Extended_Pictographic}/u]`,
        },
        {
          message:
            'Emojis are not allowed in log() calls in the Electron main or preload processes.',
          selector: String.raw`CallExpression[callee.name="log"] > TemplateLiteral > TemplateElement[value.raw=/\p{Extended_Pictographic}/u]`,
        },
      ],
    },
  },

  {
    files: ['src-electron/main/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['**/src-electron/preload/**'],
              message:
                'Main process should not import from preload scripts. Preload runs in a separate context.',
            },
          ],
        },
      ],
    },
  },

  {
    files: ['src-electron/preload/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['**/src-electron/main/**'],
              message:
                'Preload scripts should not import from main process. Preload runs in a separate context with limited Node.js access.',
            },
            {
              group: ['@sentry/*'],
              message:
                "The preload's isolated world has no Sentry client, so Sentry calls here are silently dropped. Use capturePreloadError from src-electron/preload/log, which forwards errors to the main process.",
            },
          ],
        },
      ],
    },
  },
  {
    plugins: {
      local: {
        rules: {
          'no-bare-pinia-use': {
            create(context) {
              const installed = new Set();
              const piniaDeclarations = new Map();
              const registeredPlugins = new Set();

              return {
                CallExpression(node) {
                  if (
                    node.callee.type !== 'MemberExpression' ||
                    node.callee.property.type !== 'Identifier' ||
                    node.callee.property.name !== 'use'
                  ) {
                    return;
                  }

                  const object = node.callee.object;

                  // pinia.use(plugin) - registers a plugin on the pinia.
                  if (
                    object.type === 'Identifier' &&
                    piniaDeclarations.has(object.name)
                  ) {
                    registeredPlugins.add(object.name);
                  }

                  // app.use(pinia) / createApp({}).use(pinia) - installs the
                  // pinia into an app, flushing the deferred plugins.
                  for (const argument of node.arguments) {
                    if (
                      argument.type === 'Identifier' &&
                      piniaDeclarations.has(argument.name)
                    ) {
                      installed.add(argument.name);
                    }
                  }
                },
                'Program:exit'() {
                  for (const name of registeredPlugins) {
                    if (!installed.has(name)) {
                      context.report({
                        message:
                          'Pinia v4 defers plugins registered via pinia.use() until the pinia is installed into an app. Install it with createApp({}).use(pinia) (or app.use(pinia)), or use createTestingPinia().',
                        node: piniaDeclarations.get(name),
                      });
                    }
                  }
                },
                VariableDeclarator(node) {
                  if (
                    node.init?.type === 'CallExpression' &&
                    node.init.callee.type === 'Identifier' &&
                    node.init.callee.name === 'createPinia' &&
                    node.id.type === 'Identifier'
                  ) {
                    piniaDeclarations.set(node.id.name, node);
                  }
                },
              };
            },
            meta: {
              docs: {
                description:
                  'require createPinia() + pinia.use() to install the pinia into an app in tests',
              },
              schema: [],
              type: 'problem',
            },
          },
          'no-watch-before-const': {
            create(context) {
              let watcherSeen = false;

              return {
                Program(node) {
                  watcherSeen = false;

                  for (const stmt of node.body) {
                    // Detect watch / watchEffect / watchImmediate
                    if (
                      stmt.type === 'ExpressionStatement' &&
                      stmt.expression.type === 'CallExpression'
                    ) {
                      const callee = stmt.expression.callee;

                      if (
                        callee.type === 'Identifier' &&
                        [
                          'until',
                          'watch',
                          'watchArray',
                          'watchAtMost',
                          'watchDebounced',
                          'watchDeep',
                          'watchEffect',
                          'watchIgnorable',
                          'watchImmediate',
                          'watchOnce',
                          'watchPausable',
                          'watchThrottled',
                          'watchTriggerable',
                          'watchWithFilter',
                          'whenever',
                        ].includes(callee.name)
                      ) {
                        watcherSeen = true;
                      }
                    }

                    // Warn if const comes after a watcher
                    if (
                      watcherSeen &&
                      stmt.type === 'VariableDeclaration' &&
                      stmt.kind === 'const'
                    ) {
                      context.report({
                        message:
                          'Place watchers/whenever after all const declarations.',
                        node: stmt,
                      });
                    }
                  }
                },
              };
            },
            meta: {
              docs: {
                description:
                  'disallow watchers/whenever before const declarations',
              },
              schema: [],
              type: 'problem',
            },
          },
        },
      },
    },

    rules: {
      'local/no-watch-before-const': 'warn',
    },
  },
  skipFormattingConfig,
]);
