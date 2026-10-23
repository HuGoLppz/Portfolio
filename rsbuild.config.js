// @ts-check
import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { SEO, SITE_URL, jsonLdScript, staticContent } from './src/seo.js';

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  plugins: [pluginReact()],
  source: {
    entry: {
      index: './src/index.jsx',
    },
    assetsInclude: /\.glb$/,
  },
  html: {
    template: './src/index.html',
    title: SEO.title,
    favicon: './public/favicon.png',
    appIcon: {
      name: 'Hugo López Sanz',
      icons: [{ src: './public/favicon.png', size: 512 }],
    },
    templateParameters: {
      seo: SEO,
      siteUrl: SITE_URL,
      jsonLd: jsonLdScript,
      staticContent,
    },
  },
});
