import '@testing-library/jest-dom';

import './src/renderer/i18n';

// Mock window.electronAPI
Object.defineProperty(window, 'electronAPI', {
  value: {
    getIcon: jest.fn().mockResolvedValue({ dataUrl: 'data:image/png;base64,mock' }),
    parseShortcut: jest.fn().mockResolvedValue(null),
    getPathForFile: jest.fn((file: { path?: string }) => file.path ?? ''),
  },
  writable: true,
});
