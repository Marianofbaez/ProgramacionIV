export default {
    preset: "ts-jest",
    testEnvironment: "node",
    testMatch: [
        "**/*.spec.ts",
        "**/tests/**/*.test.ts",
    ],
    moduleNameMapper: {
        "^@/(.*)$": "<rootDir>/src/$1",
    },
    collectCoverageFrom: [
        "src/**/*.ts",
        "!src/**/*.spec.ts",
        "!src/**/*.dto.ts",
        "!src/**/*.orm*.ts",
        "!src/main.ts",
        "!src/**/*.module.ts",
    ],
    coverageDirectory: "coverage",
    coverageReporters: ["text", "lcov", "html"],
    roots: ["<rootDir>/src", "<rootDir>/tests"],
    testTimeout: 10000,
};
