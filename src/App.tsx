import { useState, type ReactNode } from 'react';
import { Footer, Header } from './components/Shell';
import { MascotPerch } from './components/MascotPerch';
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

function Page({ hash, savedOpen, savedPillar }: { hash: string; savedOpen: string[]; savedPillar?: string }) {
  const route = parseRoute(hash);
  const [resumeOpen, setResumeOpen] = useState(false);
  const resume = () => setResumeOpen(true);
  const close = () => setResumeOpen(false);

  let title = 'Page not found';
  let content: ReactNode;
  switch (route.page) {
    case 'home':
      title = '';
      content = <Home resume={resume} savedPillar={savedPillar} />;
      break;
    case 'about':
      title = 'About';
      content = <About resume={resume} />;
      break;
    case 'projects':
      title = projects.find(p => p.slug === route.slug)?.name ?? 'Projects';
      content = <Projects slug={route.slug} savedOpen={savedOpen} />;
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

  return (
    <>
      <title>{title ? title + ' | ' + name : name}</title>
      <a
        href="#main"
        className="skip-link"
        onClick={e => {
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
      >
        Skip to content
      </a>
      <Header page={content ? (route.page === 'note' ? 'notes' : route.page) : ''} resume={resume} />
      <main id="main" tabIndex={-1}>
        {content ?? (
          <div className="wrap not-found">
            <div className="not-found-stage">
              <MascotPerch on="canvas" />
            </div>
            <h1 className="missing" tabIndex={-1}>
              There is no page at {hash}. Try <a href="#/projects">Projects</a> or <a href="#/">Home</a>.
            </h1>
          </div>
        )}
      </main>
      <Footer />
      {resumeOpen && <Resume close={close} />}
    </>
  );
}

export default function App() {
  const view = useNavigation();
  return <Page key={view.key} hash={view.hash} savedOpen={view.openProjects} savedPillar={view.savedPillar} />;
}