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
});
