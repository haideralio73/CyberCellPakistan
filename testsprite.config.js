module.exports = {
  projectName: 'CyberCellPakistan',
  projectType: 'react-typescript',
  testFramework: 'jest',
  testEnvironment: 'jsdom',
  sourceDirectory: 'src',
  testDirectory: 'src/__tests__',
  buildCommand: 'npm run build',
  testCommand: 'npm test',
  coverageCommand: 'npm run test:coverage',
  lintCommand: 'npm run lint',
  
  // Test configuration
  testConfig: {
    jest: {
      preset: 'ts-jest',
      testEnvironment: 'jsdom',
      setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],
      transform: {
        '^.+\\.(ts|tsx)$': ['ts-jest', {
          tsconfig: {
            jsx: 'react-jsx',
            esModuleInterop: true,
            allowSyntheticDefaultImports: true
          }
        }]
      },
      testMatch: [
        '<rootDir>/src/**/__tests__/**/*.{ts,tsx}',
        '<rootDir>/src/**/*.{test,spec}.{ts,tsx}',
      ],
      moduleNameMapping: {
        '\\.(css|less|scss|sass)$': 'identity-obj-proxy'
      }
    }
  },
  
  // Project analysis
  analysis: {
    components: [
      'App.tsx',
      'Layout.tsx',
      'Header.tsx',
      'Footer.tsx',
      'HomePage.tsx',
      'AwarenessPage.tsx',
      'GuidesPage.tsx'
    ],
    pages: [
      'HomePage.tsx',
      'AwarenessPage.tsx',
      'GuidesPage.tsx'
    ],
    utilities: [
      'index.css',
      'tailwind.config.js'
    ]
  },
  
  // Test scenarios
  testScenarios: [
    'Component Rendering',
    'User Interactions',
    'Responsive Design',
    'Accessibility',
    'Performance',
    'Security Features',
    'Mobile Compatibility'
  ],
  
  // Quality gates
  qualityGates: {
    testCoverage: 80,
    lintErrors: 0,
    buildSuccess: true,
    accessibilityScore: 90,
    performanceScore: 85
  }
};
