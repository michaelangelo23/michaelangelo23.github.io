import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// react owns document.title after mount
document.head.querySelector('title')?.remove();
createRoot(document.getElementById('root')!).render(<App />);
