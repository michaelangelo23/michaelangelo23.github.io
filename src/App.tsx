import { useEffect, useState, type ReactNode } from 'react';
import { Header, Footer } from './components/Shell';
import { Mascot } from './components/Mascot';
import { Search } from './components/Modal';
import { About, Resume } from './pages/About';
import { Home } from './pages/Home';
import { Article, Notes } from './pages/Notes';
import { Hobbies } from './pages/Hobbies';
import { Projects } from './pages/Projects';
import { name } from './data/profile';
import { notes, topics } from './data/notes';
import { categories, photos } from './data/hobbies';
import { projects } from './data/projects';
import { parseRoute } from './utils/portfolio';
import { useNavigation } from './utils/navigation';

function Page({ hash }: { hash: string }) {
  const route = parseRoute(hash);
  const [modal, setModal] = useState<'search' | 'resume' | null>(null);
  const resume = () => setModal('resume');
  const close = () => setModal(null);
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if (e.defaultPrevented || e.isComposing || document.querySelector('dialog[open]')) return;
      if (e.target instanceof HTMLElement && (e.target.isContentEditable || e.target.matches('input,textarea,select'))) return;
      if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey)) {
        e.preventDefault();
        setModal('search');
      }
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, []);
  let title = 'Page not found';
  let content: ReactNode;
  switch (route.page) {
    case 'home':
      title = '';
      content = <Home resume={resume} />;
      break;
    case 'about':
      title = 'About';
      content = <About resume={resume} />;
      break;
    case 'projects':
      title = projects.find(p => p.slug === route.slug)?.name ?? 'Projects';
      content = <Projects slug={route.slug} />;
      break;
    case 'notes':
      title = route.topic === 'all' ? 'Notes' : topics[route.topic] + ' notes';
      content = <Notes topic={route.topic} />;
      break;
    case 'note': {
      const note = notes.find(n => n.slug === route.slug);
      if (note && (!route.heading || [note.heading, 'how-i-checked-this'].includes(route.heading))) {
        title = note.title;
        content = <Article note={note} heading={route.heading} />;
      }
      break;
    }
    case 'hobbies': {
      const photo = photos.find(p => p.id === route.id);
      if (!route.id || photo) {
        title = photo?.caption ?? (route.cat === 'all' ? 'Hobbies' : categories[route.cat][0]);
        content = <Hobbies cat={route.cat} photo={photo} />;
      }
    }
  }
  const showFooterMascot = Boolean(content) && !['home', 'hobbies'].includes(route.page);
  return <>
    <title>{title ? title + ' | ' + name : name}</title>
    <a href="#main" className="skip-link" onClick={e => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to content</a>
    <Header page={content ? route.page === 'note' ? 'notes' : route.page : ''} open={() => setModal('search')} />
    <main id="main" tabIndex={-1} className="wrap">
      {content ?? <div className="not-found"><Mascot scale={6} /><h1 className="missing" tabIndex={-1}>There is no page at {hash}. Try <a href="#/projects">Projects</a>, or press / to search.</h1></div>}
    </main>
    <Footer showMascot={showFooterMascot} />
    {modal === 'resume' && <Resume close={close} />}
    {modal === 'search' && <Search close={close} />}
  </>;
}
export default function App() {
  const view = useNavigation();
  return <Page key={view.key} hash={view.hash} />;
}
