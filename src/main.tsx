import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// The static title is for the initial HTML. React owns it after mount.
document.head.querySelector('title')?.remove();
createRoot(document.getElementById('root')!).render(<App />);
