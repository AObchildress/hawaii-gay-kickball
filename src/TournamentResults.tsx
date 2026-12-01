import { Medal, Trophy } from 'lucide-react';

type TournamentResultsProps = {
  title?: string;
  className?: string;
};

export default function TournamentResults({
  title = 'Tournament Results',
  className = 'scroll-mt-6 border-t border-white/25 pt-6',
}: TournamentResultsProps) {
  return (
    <section id="results" aria-labelledby="classic-results-title" className={className}>
      <h2 id="classic-results-title" className="text-2xl font-extrabold">{title}</h2>
      <p className="mt-2 text-white/90">Congratulations to our 2026 Aloha Kickball Classic champions and runners-up! Mahalo to every team for a weekend of pride, play, and ʻohana.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-amber-200/60 bg-slate-950/90 p-6 shadow-xl">
          <Trophy className="h-9 w-9 text-amber-300" aria-hidden="true" />
          <p className="mt-4 text-sm font-bold uppercase tracking-widest text-amber-300">1st Place · Champions</p>
          <h3 className="mt-2 text-3xl font-extrabold text-white">Salty Gulps</h3>
          <p className="mt-2 text-slate-200">Congratulations on taking home the championship!</p>
        </div>
        <div className="rounded-2xl border border-teal-200/40 bg-slate-950/90 p-6 shadow-xl">
          <Medal className="h-9 w-9 text-teal-200" aria-hidden="true" />
          <p className="mt-4 text-sm font-bold uppercase tracking-widest text-teal-200">2nd Place · Runners-Up</p>
          <h3 className="mt-2 text-3xl font-extrabold text-white">Dirty Bases</h3>
          <p className="mt-2 text-slate-200">Congratulations on an incredible tournament!</p>
        </div>
      </div>
    </section>
  );
}
