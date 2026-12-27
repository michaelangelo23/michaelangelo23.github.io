import { useEffect } from 'react';
import { categories, next, photos, type Category, type Photo } from '../data/hobbies';
import { Filters } from '../components/Filters';
import { MascotPerch } from '../components/MascotPerch';
import { Modal } from '../components/Modal';
import { navigate, syncHash } from '../utils/navigation';

const keys = Object.keys(categories) as Category[];

function PhotoImage({ photo }: { photo: Photo }) {
  return (
    <img
      src={photo.imageUrl}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      loading="lazy"
      decoding="async"
    />
  );
}

function Lightbox({ photo }: { photo: Photo }) {
  const index = photos.indexOf(photo);
  const move = (step: number) => {
    const item = photos[(index + step + photos.length) % photos.length];
    syncHash('/hobbies/' + item.id);
  };
  useEffect(() => {
    function arrow(e: KeyboardEvent) {
      if (photos.length < 2) return;
      const step = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0;
      if (!step) return;
      const item = photos[(index + step + photos.length) % photos.length];
      syncHash('/hobbies/' + item.id);
    }
    window.addEventListener('keydown', arrow);
    return () => window.removeEventListener('keydown', arrow);
  }, [index]);
  const close = () => (history.state?.fromSheet ? history.back() : navigate('/hobbies', true));
  return (
    <Modal kind="lightbox" close={close} label="Photograph">
      <div className="dialog-bar">
        <button type="button" disabled={photos.length < 2} onClick={() => move(-1)}>Prev</button>
        <button type="button" disabled={photos.length < 2} onClick={() => move(1)}>Next</button>
        <button type="button" className="bar-close" onClick={close}>Close</button>
      </div>
      <figure>
        <PhotoImage photo={photo} />
        <figcaption aria-live="polite">{photo.caption}</figcaption>
      </figure>
    </Modal>
  );
}

export function Hobbies({ cat, photo }: { cat: Category | 'all'; photo?: Photo }) {
  const inCategory = (key: Category) => photos.filter(p => p.category === key);
  const shown = keys.filter(key => (cat === 'all' || key === cat) && inCategory(key).length > 0);

  return (
    <div className="wrap page-wrap">
      <div className="hobbies-hero">
        <div>
          <h1 tabIndex={-1}>Hobbies</h1>
          {!photos.length && (
            <p className="lead prose section-spacer">
              No photos yet. I only post pictures I took myself. The first will be {next}.
            </p>
          )}
        </div>
        <div className="hobbies-perch">
          <MascotPerch on="armchair" />
        </div>
      </div>

      {photos.length > 0 && (
        <Filters
          label="Photo category"
          current={cat}
          path="/hobbies?cat="
          items={[
            { key: 'all', text: 'All', count: photos.length },
            ...keys
              .map(key => ({ key, text: categories[key], count: inCategory(key).length }))
              .filter(item => item.count > 0 || item.key === cat),
          ]}
        />
      )}

      {shown.map(key => (
        <section className="strip" key={key}>
          <h2>{categories[key]}</h2>
          <div className="frames">
            {inCategory(key).map(item => (
              <figure key={item.id} className="frame">
                <a className="f" href={'/hobbies/' + item.id}>
                  <PhotoImage photo={item} />
                </a>
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
      {photos.length > 0 && !shown.length && <p>No photos here yet.</p>}
      {photo && <Lightbox photo={photo} />}
    </div>
  );
}