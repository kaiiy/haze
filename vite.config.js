import { copyFileSync, mkdirSync } from 'fs';
import { dirname, resolve } from 'path';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue'
import { STAGE_IDS } from './assets/js/order'

const root = resolve(__dirname);
const outDir = resolve(root, 'dist');

/**
 * GitHub Pages にはどの URL でも index.html を返す設定がないので、各 URL の位置に index.html を複製する。
 * /stages/3 には stages/3.html が返る。stage3.html などは SPA になる前の URL。
 */
const copyIndexToRoutes = () => ({
    name: 'copy-index-to-routes',
    apply: 'build',
    closeBundle() {
        const pages = ['404', 'hint', 'allclear', 'about', 'stages', 'stages/index'];
        for (const id of STAGE_IDS) pages.push(`stages/${id}`, `stages/stage${id.replace('-', '_')}`);
        for (const page of pages) {
            const file = resolve(outDir, `${page}.html`);
            mkdirSync(dirname(file), { recursive: true });
            copyFileSync(resolve(outDir, 'index.html'), file);
        }
    },
});

export default defineConfig({
    root,
    plugins: [vue(), copyIndexToRoutes()],
    publicDir: resolve(root, 'public'),
    build: {
        outDir,
        emptyOutDir: true,
        sourcemap: true,
        // 画像 (合計約150KB) をすべて JS に埋め込み、画面の切り替え時に通信が起きないようにする
        assetsInlineLimit: 200 * 1024,
    },
});
