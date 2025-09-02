"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var config_1 = require("vitest/config");
exports.default = (0, config_1.defineConfig)({
    test: {
        globals: true,
        environment: 'node',
        include: ['**/*.spec.ts', '**/*.spec.tsx'],
        exclude: ['**/node_modules/**', '**/dist/**', '**/.completed/**']
    }
});
