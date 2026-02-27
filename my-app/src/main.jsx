import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';
import App from './App.jsx';
import { TarefasProvider } from './context/TarefasProvider.jsx';
import './index.css';


const root = document.getElementById('root');

createRoot(root).render(
  <StrictMode>
    <TarefasProvider>
      <App />
    </TarefasProvider>
  </StrictMode>
);

