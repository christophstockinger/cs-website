import { defineConfig } from 'vite-plus';
import laravel from 'laravel-vite-plugin';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/site.css', 'resources/js/site.ts'],
            refresh: true,
        }),
        tailwindcss(),
    ],
    server: {
        watch: {
            ignored: ['**/storage/framework/views/**', '**/storage/statamic/**'],
        },
    },
    fmt: {
        tabWidth: 4,
        singleQuote: true,
        printWidth: 100,
        sortPackageJson: false,
        ignorePatterns: [
            '.claude/**',
            '.junie/**',
            '.mcp.json',
            'boost.json',
            '**/*.md',
            '**/*.yaml',
            '**/*.yml',
            '*.lock',
            'package-lock.json',
            'app/**',
            'bootstrap/**',
            'config/**',
            'content/**',
            'database/**',
            'lang/**',
            'public/**',
            'resources/views/**',
            'routes/**',
            'storage/**',
            'tests/**',
            'users/**',
            'vendor/**',
        ],
    },
    lint: {
        categories: {
            correctness: 'error',
        },
        ignorePatterns: ['public/**', 'storage/**', 'vendor/**'],
        options: {
            typeAware: true,
            typeCheck: true,
        },
    },
});
