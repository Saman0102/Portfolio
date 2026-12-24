import { StrictMode } from 'react'
import {createRoot} from 'react-dom/client';
import { BrowserRouter} from 'react-router'
import '@fontsource-variable/inter';
import '@fontsource-variable/source-serif-4';
import './styles/tokens.css';
import './styles/global.css';
import "./lib/nepali-theme-toggle/styles.css";
import "./lib/nepali-theme-toggle/cdn.js";
import App from './App.jsx'

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
