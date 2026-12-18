import { defineConfig } from "umi";

export default defineConfig({
  routes: [
    { path: "/", component: "index" },
    { path: "/docs", component: "docs" },
  ],
  npmClient: 'npm',
  plugins: [
    '@umijs/plugins/dist/antd',
    '@umijs/plugins/dist/dva',
  ],
  utoopack: {},
});
