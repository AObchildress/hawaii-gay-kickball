import { useEffect, useState } from 'react';

const galleries = [
  { day: 'Saturday', date: 'November 14', href: 'https://ericzmartin.smugmug.com/Aloha-Kickball-Classic-Saturday-Nov-14th-Kona' },
  { day: 'Sunday', date: 'November 15', href: 'https://ericzmartin.smugmug.com/Aloha-Kickball-Classic-Sunday-Nov-15th-Kona' },
];

const photos = [
  {
    gallery: galleries[0],
    src: 'https://photos.smugmug.com/Aloha-Kickball-Classic-Saturday-Nov-14th-Kona/i-7MqkZc6/0/LbMjbfvMhHNXfWW6G7Lfg9G5jR4SNFJvMBJB4wXQw/L/KonaKickballClassic2026%C2%A9ezm2026-1246-2-L.jpg',
    alt: 'A player jumps for the red kickball as two players run across the infield.',
  },
  {
    gallery: galleries[1],
    src: 'https://photos.smugmug.com/Aloha-Kickball-Classic-Sunday-Nov-15th-Kona/i-TzSj7WL/0/K2TwGNdJ3rcFNMs99d7T8n9sFtmmszwzCNRZmfBXq/L/KonaKickballClassic2026%C2%A9ezm2026-4014-L.jpg',
    alt: 'A fielder holds the red kickball beside a player sliding on the grass.',
  },
  {
    gallery: galleries[0],
    src: 'https://photos.smugmug.com/Aloha-Kickball-Classic-Saturday-Nov-14th-Kona/i-C9VQtCb/0/MJ3thWXRksP5G443MG2GhL825mSMmBSctTthBvkCj/M/KonaKickballClassic2026%C2%A9ezm2026-1222-M.jpg',
    alt: 'A performer onstage under blue and violet lights at the tournament festivities.',
  },
  {
    gallery: galleries[1],
    src: 'https://photos.smugmug.com/Aloha-Kickball-Classic-Sunday-Nov-15th-Kona/i-4ZkBvHJ/0/L548j7DwLQsZ8KLNRW7ffKFXrwwFpcfbLcC8tfcH5/M/KonaKickballClassic2026%C2%A9ezm2026-3774-M.jpg',
    alt: 'A player in yellow shorts runs toward a red kickball on the grass.',
  },
];

const controlClass = 'rounded-lg border border-violet-200 px-3 py-2 text-sm font-bold text-violet-900 transition hover:bg-violet-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700';

export default function TournamentGallery() {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const photo = photos[index];

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsPlaying(!motion.matches);

    const stopForReducedMotion = (event: MediaQueryListEvent) => {
      if (event.matches) setIsPlaying(false);
    };
    motion.addEventListener('change', stopForReducedMotion);
    return () => motion.removeEventListener('change', stopForReducedMotion);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % photos.length), 6000);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const showPhoto = (direction: number) => {
    setIsPlaying(false);
    setIndex((current) => (current + direction + photos.length) % photos.length);
  };

  return (
    <section
      id="tournament-gallery"
      aria-labelledby="tournament-gallery-title"
      className="grid scroll-mt-28 items-center gap-6 p-6 sm:p-8 lg:grid-cols-[3fr_2fr] lg:gap-10 lg:p-10"
      onMouseEnter={() => setIsPlaying(false)}
      onFocusCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsPlaying(false);
      }}
    >
      <div className="lg:col-start-2 lg:row-start-1">
        <h3 id="tournament-gallery-title" className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Tournament Photos</h3>
        <p className="mt-2 text-slate-600">Photography by Eric Z-Martin</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {galleries.map(({ day, date, href }) => (
            <a key={day} href={href} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-violet-700 px-4 py-3 text-sm font-bold text-white transition hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700">
              {day}, {date} photos
            </a>
          ))}
        </div>
      </div>
      <figure className="min-w-0 lg:col-start-1 lg:row-start-1">
        <a href={photo.gallery.href} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-2xl bg-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700" aria-label={`Open the ${photo.gallery.day} photo gallery`}>
          <img src={photo.src} alt={photo.alt} loading="lazy" className="aspect-[3/2] w-full object-contain" />
        </a>
        <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <span aria-live={isPlaying ? 'off' : 'polite'} className="text-sm font-semibold text-slate-700">
            {photo.gallery.day}, {photo.gallery.date} · Photo {index + 1} of {photos.length}
          </span>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={controlClass} onClick={() => setIsPlaying((playing) => !playing)}>{isPlaying ? 'Pause' : 'Play'}</button>
            <button type="button" className={controlClass} onClick={() => showPhoto(-1)} aria-label="Previous photo">Previous</button>
            <button type="button" className={controlClass} onClick={() => showPhoto(1)} aria-label="Next photo">Next</button>
          </div>
        </figcaption>
      </figure>
    </section>
  );
}
