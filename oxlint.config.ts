import { defineConfig } from 'oxlint';

export default defineConfig({
  // 不检查文档、构建产物和 Astro 生成目录。
  ignorePatterns: ['**/docs/**', '**/dist/**', '**/.astro/**'],
  // 启用正确性规则，并将违规提升为错误，阻止提交。
  categories: {
    correctness: 'error',
  },
  // 针对不同源码目录声明运行环境，避免浏览器和 Node 全局变量被误报。
  overrides: [
    {
      // Astro、TypeScript 和 TSX 源码同时使用浏览器与 Node API。
      files: ['packages/*/src/**/*.{astro,ts,tsx}'],
      env: {
        // 提供 window、document 等浏览器全局变量。
        browser: true,
        // 提供 process、Buffer 等 Node.js 全局变量。
        node: true,
      },
    },
    {
      // Service Worker 使用独立的 Worker 全局变量。
      files: ['packages/blog/public/service-worker.js'],
      env: {
        // 提供 self、clients 等 Service Worker 全局变量。
        serviceworker: true,
      },
    },
  ],
  // 补充 text-editor ESLint 严格配置中 Oxlint 支持的规则。
  rules: {
    // 变量没有重新赋值时必须使用 const。
    'eslint/prefer-const': 'error',
    // 禁止声明后未使用的变量、参数和导入，以下划线开头的名称允许忽略。
    'eslint/no-unused-vars': [
      'error',
      {
        args: 'all',
        argsIgnorePattern: '^_',
        caughtErrors: 'all',
        caughtErrorsIgnorePattern: '^_',
        destructuredArrayIgnorePattern: '^_',
        varsIgnorePattern: '^_',
        ignoreRestSiblings: true,
      },
    ],
    // 禁止重复声明同一个变量。
    'eslint/no-redeclare': 'error',
    // 禁止空函数实现。
    'eslint/no-empty-function': 'error',
    // 显式 any 作为警告，保持与 text-editor 配置一致。
    'typescript/no-explicit-any': 'warn',
  },
});
