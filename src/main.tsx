import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// react owns document.title after mount
document.head.querySelector('title')?.remove();
const root = document.getElementById('root')!;
// a query (?topic, ?bench) picks a view the static file does not hold, so render those fresh
if (root.firstElementChild && !location.search) hydrateRoot(root, <App />);
else { root.replaceChildren(); createRoot(root).render(<App />); }
