/**
 * Application Entry Point
 * Pure standard JavaScript
 */

import { ToddlerTrainApp } from './app.js';

window.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('root');
  if (root) {
    window.trainApp = new ToddlerTrainApp(root);
  }
});

// Also initialize immediately if DOM is already ready
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  const root = document.getElementById('root');
  if (root && !window.trainApp) {
    window.trainApp = new ToddlerTrainApp(root);
  }
}
