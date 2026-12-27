import { renderToString } from 'react-dom/server';
import App from './App';
import { notes } from './data/notes';
import { projects } from './data/projects';

export const routes = ['/', '/projects', ...projects.map(p => '/projects/' + p.slug),
  '/about', '/notes', ...notes.map(n => '/notes/' + n.slug), '/hobbies'];
export const render = () => renderToString(<App />);
