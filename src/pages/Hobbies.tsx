import { useEffect, useState } from 'react';
import { categories, next, photos, type Category, type Photo } from '../data/hobbies';
import { Filters } from '../components/Filters';
import { MascotPerch } from '../components/MascotPerch';
import { Modal } from '../components/Modal';
import { navigate } from '../utils/navigation';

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
  function move(step: number) {
    const item = photos[(index + step + photos.length) % photos.length];
    navigate('#/hobbies/' + item.id, true);
  }
  useEffect(() => {
    function arrow(e: KeyboardEvent) {
      if (photos.length < 2) return;
      if (e.key === 'ArrowLeft') move(-1);
      if (e.key === 'ArrowRight') move(1);
    }
    window.addEventListener('keydown', arrow);
    return () => window.removeEventListener('keydown', arrow);
  });
  const close = () => (history.state?.fromSheet ? history.back() : navigate('#/hobbies', true));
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
  const [desktop, setDesktop] = useState(() => matchMedia('(min-width: 768px)').matches);
  useEffect(() => {
    const media = matchMedia('(min-width: 768px)');
    const resize = () => setDesktop(media.matches);
    media.addEventListener('change', resize);
    return () => media.removeEventListener('change', resize);
  }, []);
  const perStrip = cat === 'all' ? (desktop ? 6 : 3) : 12;
  let number = 0;

  return (
    <div className="wrap page-wrap">
      <div className="hobbies-hero">
        <div>
          <h1 tabIndex={-1}>Hobbies</h1>
          {!photos.length && (
            <p className="lead prose section-spacer">
              Empty for now. This page only gets photos I took myself, so it fills up one frame at a time.
            </p>
          )}
        </div>
        <div className="hobbies-perch">
          <MascotPerch on="canvas" />
        </div>
      </div>

      {photos.length > 0 && (
        <Filters
          label="Photo category"
          current={cat}
          path="#/hobbies?cat="
          items={[
            { key: 'all', text: 'All', count: photos.length },
            ...keys.map(key => ({
              key,
              text: categories[key][0],
              count: photos.filter(p => p.category === key).length,
            })),
          ]}
        />
      )}

      {keys
        .filter(key => cat === 'all' || key === cat)
        .map(key => {
          const items = photos.filter(p => p.category === key);
          const count = items.length
            ? Math.max(perStrip, items.length + Number(next.category === key))
            : Number(next.category === key);
          return (
            <section className="strip" key={key}>
              <h2>{categories[key][0]}</h2>
              <p>{categories[key][1]}</p>
              {count > 0 ? (
                <div className="frames">
                  {Array.from({ length: count }, (_, i) => {
                    const item = items[i];
                    const upcoming = next.category === key && i === items.length;
                    const label = ++number;
                    return (
                      <figure key={label} className={'frame' + (upcoming ? ' next' : '')}>
                        {item ? (
                          <a className="f" href={'#/hobbies/' + item.id}>
                            <PhotoImage photo={item} />
                          </a>
                        ) : (
                          <div className="f">
                            {import.meta.env.DEV && <code>public/hobbies/{key}/</code>}
                          </div>
                        )}
                        <figcaption>
                          {item && <span>{label}</span>}
                          {item && item.caption}
                          {upcoming && 'Next: ' + next.subject}
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              ) : (
                <p className="small muted strip-empty">No photos yet.</p>
              )}
            </section>
          );
        })}
      {photo && <Lightbox photo={photo} />}
    </div>
  );
}