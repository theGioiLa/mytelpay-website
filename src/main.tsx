import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import App from './app/App.tsx';
import './styles/index.css';

if (import.meta.env.VITE_DISABLE_REACT_DEVTOOLS === 'true') {
  const n = () => {};
  window.__REACT_DEVTOOLS_GLOBAL_HOOK__ = {
    inject: n,
    onCommitFiberRoot: n,
    onCommitFiberUnmount: n,
    supportsFiber: true,
  };
}

createRoot(document.getElementById('root')!).render(
  <HelmetProvider>
    <App />
  </HelmetProvider>,
);
