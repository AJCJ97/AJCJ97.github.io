// astro.config.mjs
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

export default defineConfig({
    site: 'https://ajcj97.github.io/', 
    
    base: '/',                  

    outDir: './dist',
    trailingSlash: 'always',
    output: 'static',
    vite: {
        plugins: [tailwindcss()],
    },
    
    integrations: [react()],

    // Código con colores para tema claro y oscuro (se elige según data-theme en global.css)
    markdown: {
        shikiConfig: {
            themes: { light: 'github-light', dark: 'github-dark' },
            defaultColor: false,
        },
    },
});