
import './style.css';
import { App } from './App.js';

const app = document.getElementById('app');

if (app) {
  app.appendChild(App());
} else {
  console.error('App container #app was not found.');
}
