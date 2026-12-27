import { Fragment, useLayoutEffect, useState, type ReactNode } from 'react';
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
import { navigate, useNavigation } from './utils/navigation';

export default function App() {
  const view = useNavigation();
  const route = parseRoute(view.hash);
  const [resumeOpen, setResumeOpen] = useState(false);
  useLayoutEffect(() => {
    setResumeOpen(false);
  }, [view.key]);
  const showResume = route.page === 'resume' || resumeOpen;
  const openResume = () => setResumeOpen(true);
  const closeResume = () => {
    setResumeOpen(false);
    if (route.page === 'resume') navigate('/about', true);
  };

  let title = 'Page not found';
  let content: ReactNode;
  switch (route.page) {
    case 'home':
      title = '';
      content = <Home resume={openResume} />;
      break;
    case 'about':
      title = 'About';
      content = <About resume={openResume} />;
      break;
    case 'resume':
      title = 'Resume';
      content = <About resume={openResume} />;
      break;
    case 'projects':
      title = projects.find(p => p.slug === route.slug)?.name ?? 'Projects';
      content = <Projects slug={route.slug} savedOpen={view.openProjects} />;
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
        title = photo?.caption ?? (route.cat === 'all' ? 'Hobbies' : categories[route.cat]);
        content = <Hobbies cat={route.cat} photo={photo} />;
      }
    }
  }

  return (
    <>
      <title>{title ? title + ' | ' + name : name + ', Computer Engineering student in Cebu City'}</title>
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
      <Header page={content ? (route.page === 'note' ? 'notes' : route.page === 'resume' ? 'about' : route.page) : ''} resume={openResume} />
      <main id="main" tabIndex={-1}>
        <Fragment key={view.key}>
          {content ?? (
            <div className="wrap not-found">
              <div className="not-found-stage">
                <MascotPerch on="canvas" />
              </div>
              <h1 className="missing" tabIndex={-1}>
                There is no page at {view.hash}. Try <a href="/projects">Projects</a> or <a href="/">Home</a>.
              </h1>
            </div>
          )}
        </Fragment>
      </main>
      <Footer />
      {showResume && <Resume close={closeResume} />}
    </>
  );
}