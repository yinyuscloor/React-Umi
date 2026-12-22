import { defineConfig } from "umi";

export default defineConfig({
  npmClient: 'npm',
  plugins: [
    '@umijs/plugins/dist/antd',
    '@umijs/plugins/dist/dva',
  ],
  antd: {},
  utoopack: {},
  dva: {},
  proxy: {
    '/api/pvp': {
      target: 'https://pvp.qq.com',
      changeOrigin: true,
      pathRewrite: { '^/api/pvp': '/web201605/js' },
    },
  },
  conventionRoutes: {
    exclude: [
      /\/components\//,
      /\/models\//,
      /\/services\//,
    ],
  },
});
