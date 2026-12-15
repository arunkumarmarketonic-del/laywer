import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const htmlPages = [
  'index.html',
  'about.html',
  'practice-areas.html',
  'constitutional-law.html',
  'service-dispute.html',
  'corporate-law.html',
  'election-petition.html',
  'land-acquisition.html',
  'upzalr-law.html',
  'society-dispute.html',
  'civil-litigation.html',
  'criminal-law.html',
  'family-law.html',
  'property-law.html',
  'banking-finance-law.html',
  'consumer-protection-law.html',
  'employment-labour-law.html',
  'intellectual-property-law.html',
  'arbitration-dispute-resolution.html',
  'our-team.html',
  'case-studies.html',
  'legal-insights.html',
  'contact.html',
  'privacy-policy.html',
  'disclaimer.html',
];

export default defineConfig(() => {
  const input = Object.fromEntries(
    htmlPages.map((file) => [file.replace(/\.html$/, ''), path.resolve(__dirname, file)]),
  );

  return {
    plugins: [
      {
        name: 'copy-static-law-firm-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) {
            return;
          }

          const dirsToCopy = [
            ['src/assets', 'src/assets'],
            ['assets', 'assets'],
            ['js', 'js'],
          ];

          for (const [srcRel, destRel] of dirsToCopy) {
            const srcPath = path.resolve(__dirname, srcRel);
            const destPath = path.resolve(distDir, destRel);
            if (fs.existsSync(srcPath)) {
              fs.cpSync(srcPath, destPath, {recursive: true, force: true});
            }
          }

          for (const fileRel of ['robots.txt', 'sitemap.xml']) {
            const srcFile = path.resolve(__dirname, fileRel);
            const destFile = path.resolve(distDir, fileRel);
            if (fs.existsSync(srcFile)) {
              fs.copyFileSync(srcFile, destFile);
            }
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        input,
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
