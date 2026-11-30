import { defineConfig } from 'oxfmt';

export default defineConfig({
  // 解析并格式化 Astro 文件中的模板、脚本和样式。
  astro: true,
  // 每行最多保留 130 个字符。
  printWidth: 130,
  // 使用两个空格缩进。
  tabWidth: 2,
  // 使用空格而不是制表符缩进。
  useTabs: false,
  // JavaScript、TypeScript 和 Astro 代码语句末尾添加分号。
  semi: true,
  // JavaScript 和 TypeScript 字符串优先使用单引号。
  singleQuote: true,
  // 对象属性仅在必要时添加引号。
  quoteProps: 'as-needed',
  // 对象字面量的大括号内保留空格。
  bracketSpacing: true,
  // ES5 兼容的尾随逗号规则。
  trailingComma: 'es5',
  // JSX 属性值优先使用单引号。
  jsxSingleQuote: true,
  // 箭头函数只有一个参数时省略参数括号。
  arrowParens: 'avoid',
  // Markdown 文本保持原有换行方式。
  proseWrap: 'preserve',
  // 按 CSS 规则处理 HTML 空白。
  htmlWhitespaceSensitivity: 'css',
  // 这些路径和文件类型不参与格式化，避免改动文档和生成文件。
  ignorePatterns: [
    '**/docs/',
    '**/dist/',
    '**/.astro/',
    '**/*.md',
    '**/*.yaml',
    '**/*.yml',
    '**/*.svg',
    '**/*.sh',
    'pnpm-lock.yaml',
    'packages/blog/scripts/migration-baseline.json',
  ],
});
