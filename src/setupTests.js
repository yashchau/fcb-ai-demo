import '@testing-library/jest-dom';

// Mock ResizeObserver for components using ResponsiveContainer (Recharts)
class ResizeObserver {
  observe() {
    // no-op
  }
  unobserve() {
    // no-op
  }
  disconnect() {
    // no-op
  }
}

window.ResizeObserver = window.ResizeObserver || ResizeObserver;

// Provide a mock alert so demo click handlers do not break tests
window.alert = window.alert || jest.fn();
