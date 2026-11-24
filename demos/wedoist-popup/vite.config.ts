import { defineConfig, type Plugin } from 'vite';

/**
 * Bettet das gebaute JS (IIFE) und CSS direkt in dist/index.html ein und entfernt
 * type="module" sowie crossorigin, damit die Demo sowohl auf Netlify/HTTP als auch
 * direkt per Doppelklick über file:// im Browser ohne CORS-Blockade läuft.
 */
function inlineSingleFileForFileProtocol(): Plugin {
  return {
    name: 'inline-single-file-iife',
    enforce: 'post',
    generateBundle(_options, bundle) {
      let htmlKey = '';
      let jsCode = '';
      let cssCode = '';

      for (const [fileName, item] of Object.entries(bundle)) {
        if (fileName.endsWith('.html') && item.type === 'asset') {
          htmlKey = fileName;
        } else if (fileName.endsWith('.js') && item.type === 'chunk') {
          jsCode += item.code;
          delete bundle[fileName];
        } else if (fileName.endsWith('.css') && item.type === 'asset') {
          cssCode += typeof item.source === 'string' ? item.source : '';
          delete bundle[fileName];
        }
      }

      if (!htmlKey) return;
      const htmlAsset = bundle[htmlKey];
      if (!htmlAsset || htmlAsset.type !== 'asset') return;

      let html = typeof htmlAsset.source === 'string' ? htmlAsset.source : '';
      html = html.replace(/<script\b[^>]*src="[^"]+"[^>]*><\/script>\s*/g, '');
      html = html.replace(/<link\b[^>]*rel="(?:stylesheet|modulepreload)"[^>]*>\s*/g, '');
      const safeCss = cssCode.replace(/<\/style>/gi, '<\\/style>');
      html = html.replace('</head>', () => `  <style>${safeCss}</style>\n</head>`);
      // Escape </script> inside bundled JS just in case
      const safeJs = jsCode.replace(/<\/script>/gi, '<\\/script>');
      html = html.replace('</body>', () => `  <script>${safeJs}</script>\n</body>`);
      htmlAsset.source = html;
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [inlineSingleFileForFileProtocol()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        format: 'iife',
        inlineDynamicImports: true,
      },
    },
  },
});
