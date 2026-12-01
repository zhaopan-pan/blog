// @ts-check
import { defineConfig } from '@huan-wu/project-standards';

export default defineConfig({
  // 延续 Blog 的源码 lint 范围。
  lintPaths: ['packages'],
  oxlint: {
    // 跳过文章、构建产物和 Astro 缓存。
    ignorePatterns: ['**/docs/**', '**/dist/**', '**/.astro/**'],
    overrides: [
      {
        // Astro 和主题源码可以使用浏览器与 Node API。
        files: ['packages/*/src/**/*.{astro,ts,tsx}'],
        env: { browser: true, node: true },
      },
      {
        // Service Worker 使用单独的全局变量。
        files: ['packages/blog/public/service-worker.js'],
        env: { serviceworker: true },
      },
    ],
  },
  oxfmt: {
    // 启用 Astro 格式，并保护文章和迁移基线。
    astro: true,
    ignorePatterns: [
      '**/docs/',
      '**/dist/',
      '**/.astro/',
      '**/*.md',
      '**/*.yaml',
      '**/*.yml',
      '**/*.svg',
      '**/*.sh',
      'packages/blog/scripts/migration-baseline.json',
    ],
  },
  typecheck: {
    // 类型检查的 tsconfig 路径以工作区根目录为基准。
    projects: ['packages/blog/tsconfig.json', 'packages/theme/tsconfig.json'],
  },
});
