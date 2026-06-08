import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            api: path.resolve(__dirname, './src/api'),
            assets: path.resolve(__dirname, './src/assets'),
            components: path.resolve(__dirname, './src/components'),
            hooks: path.resolve(__dirname, './src/hooks'),
            models: path.resolve(__dirname, './src/models'),
            modules: path.resolve(__dirname, './src/modules'),
            pages: path.resolve(__dirname, './src/pages'),
            routers: path.resolve(__dirname, './src/routers'),
            services: path.resolve(__dirname, './src/services'),
            store: path.resolve(__dirname, './src/store'),
        },
    },
    test: {
        environment: 'jsdom',
        globals: true,
        setupFiles: './src/setupTests.ts',
    },
})
