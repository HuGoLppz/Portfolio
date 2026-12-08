// @ts-check
import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import {
  SEO,
  SITE_URL,
  jsonLdScript,
  robotsTxt,
  sitemapXml,
  staticContent,
} from './src/seo.js';

/** Emite robots.txt y sitemap.xml generados desde src/seo.js. */
const pluginSeoFiles = () => ({
  name: 'seo-files',
  /** @param {import('@rsbuild/core').RsbuildPluginAPI} api */
  setup(api) {
    api.processAssets({ stage: 'additional' }, ({ compilation, sources }) => {
      compilation.emitAsset('robots.txt', new sources.RawSource(robotsTxt));
      compilation.emitAsset('sitemap.xml', new sources.RawSource(sitemapXml));
    });
  },
});

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  plugins: [pluginReact(), pluginSeoFiles()],
  source: {
    entry: {
      index: './src/index.jsx',
    },
    assetsInclude: /\.glb$/,
  },
  performance: {
    // Precarga las fuentes propias (src/fonts.css) para que lleguen a la vez que el CSS.
    preload: {
      type: 'all-assets',
      include: [/latin-(standard|opsz)-normal\.[\w]+\.woff2$/],
    },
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
