'use client';

import { useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { playMidi } from '@/lib/synth';
import { OriginalFigure } from '@/components/mdx/original-figure';
import { useI18n } from 'fumadocs-ui/contexts/i18n';
import { labels } from '@/lib/labels';

// A drawn guitar fretboard in standard tuning, high E string on top as in the book's figures.
// Every position (open string and frets 1..N) is a button that plays its note.
// mode="names": every position is labelled. mode="blank": click a position to hear it and see its name.

const STRINGS = [
  { name: 'E', midi: 64 },
  { name: 'B', midi: 59 },
  { name: 'G', midi: 55 },
  { name: 'D', midi: 50 },
  { name: 'A', midi: 45 },
  { name: 'E', midi: 40 },
];
const NAMES = ['C', 'C♯/D♭', 'D', 'D♯/E♭', 'E', 'F', 'F♯/G♭', 'G', 'G♯/A♭', 'A', 'A♯/B♭', 'B'];
const INLAYS = new Set([3, 5, 7, 9, 15, 17, 19, 21]);
const OPEN = 7; // width of the open-string column, % of the board

const name = (midi: number) => NAMES[midi % 12];

export function Guitar({
  frets = 12,
  mode = 'names',
  image,
  alt,
}: {
  frets?: number;
  mode?: 'names' | 'blank';
  image?: string;
  alt?: string;
}) {
  const t = labels(useI18n().locale);
  const [shown, setShown] = useState<Set<number>>(new Set());
  const [active, setActive] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Fret wire positions as on a real neck (each fret 2^(1/12) narrower), scaled to fill the board.
  const wire = (n: number) => (1 - 2 ** (-n / 12)) / (1 - 2 ** (-frets / 12));
  const x = (n: number) => OPEN + (100 - OPEN) * wire(n); // % from the left; x(0) is the nut
  const rowH = 100 / STRINGS.length;

  function press(key: string, midi: number, fret: number) {
    playMidi(midi);
    setActive(key);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setActive(null), 250);
    if (mode === 'blank') setShown((s) => new Set(s).add(fret * 100 + midi));
  }

  const visible = (fret: number, midi: number) => mode === 'names' || shown.has(fret * 100 + midi);

  return (
    <figure className="not-prose my-6">
      <div className="overflow-x-auto rounded-xl border bg-fd-card p-3">
        <div className="relative mx-auto min-w-[720px] select-none pl-6">
          {/* fret numbers */}
          <div className="relative h-5 text-[10px] text-fd-muted-foreground">
            {Array.from({ length: frets }, (_, i) => i + 1).map((n) => (
              <span
                key={n}
                className="absolute -translate-x-1/2"
                style={{ left: `${(x(n - 1) + x(n)) / 2}%` }}
              >
                {n}
              </span>
            ))}
          </div>
          <div className="relative h-56 sm:h-64">
            {/* fingerboard */}
            <div
              className="absolute inset-y-0 right-0 rounded-r-sm bg-amber-50 dark:bg-zinc-800"
              style={{ left: `${x(0)}%` }}
            />
            {/* inlays */}
            {Array.from({ length: frets }, (_, i) => i + 1).map((n) => {
              const left = `${(x(n - 1) + x(n)) / 2}%`;
              if (n % 12 === 0)
                return (
                  <span key={n}>
                    <span className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-zinc-300 dark:bg-zinc-600" style={{ left, top: `${rowH * 1.5 + rowH / 2}%` }} />
                    <span className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-zinc-300 dark:bg-zinc-600" style={{ left, top: `${rowH * 3.5 + rowH / 2}%` }} />
                  </span>
                );
              if (INLAYS.has(n % 12 || 12))
                return (
                  <span key={n} className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-zinc-300 dark:bg-zinc-600" style={{ left, top: '50%' }} />
                );
              return null;
            })}
            {/* nut and fret wires */}
            <div className="absolute inset-y-0 w-1.5 -translate-x-1/2 bg-zinc-800 dark:bg-zinc-300" style={{ left: `${x(0)}%` }} />
            {Array.from({ length: frets }, (_, i) => i + 1).map((n) => (
              <div key={n} className="absolute inset-y-0 w-px bg-zinc-400 dark:bg-zinc-500" style={{ left: `${x(n)}%` }} />
            ))}
            {/* strings, thicker for the low strings */}
            {STRINGS.map((s, i) => (
              <div key={i}>
                <span
                  className="absolute -left-6 w-5 -translate-y-1/2 text-right text-sm font-semibold"
                  style={{ top: `${rowH * i + rowH / 2}%` }}
                >
                  {s.name}
                </span>
                <div
                  className="absolute right-0 left-0 -translate-y-1/2 bg-zinc-500 dark:bg-zinc-400"
                  style={{ top: `${rowH * i + rowH / 2}%`, height: `${1 + i * 0.35}px` }}
                />
              </div>
            ))}
            {/* positions */}
            {STRINGS.map((s, i) =>
              Array.from({ length: frets + 1 }, (_, fret) => {
                const midi = s.midi + fret;
                const key = `${i}-${fret}`;
                const left = fret === 0 ? 0 : x(fret - 1);
                const width = fret === 0 ? x(0) : x(fret) - x(fret - 1);
                const label = name(midi);
                const sharp = label.includes('/');
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => press(key, midi, fret)}
                    aria-label={`${s.name} ${t.string}, ${fret === 0 ? t.open : `${t.fret} ${fret}`}: ${label}`}
                    className="group absolute flex items-center justify-center"
                    style={{ left: `${left}%`, width: `${width}%`, top: `${rowH * i}%`, height: `${rowH}%` }}
                  >
                    {visible(fret, midi) && (
                      <span
                        className={cn(
                          'z-10 rounded-full border bg-white px-1.5 py-0.5 leading-none text-zinc-900 shadow-sm transition-colors group-hover:border-fd-primary dark:bg-zinc-900 dark:text-zinc-100',
                          sharp ? 'text-[9px] font-medium' : 'text-xs font-semibold',
                          active === key && 'border-fd-primary bg-fd-primary text-fd-primary-foreground dark:bg-fd-primary',
                        )}
                      >
                        {label}
                      </span>
                    )}
                    {!visible(fret, midi) && (
                      <span
                        className={cn(
                          'z-10 size-3 rounded-full opacity-0 transition-opacity group-hover:bg-fd-primary/40 group-hover:opacity-100',
                          active === key && 'bg-fd-primary opacity-100',
                        )}
                      />
                    )}
                  </button>
                );
              }),
            )}
          </div>
        </div>
      </div>
      {image && (
        <div className="mt-2 overflow-hidden rounded-xl border">
          <OriginalFigure src={image} alt={alt} />
        </div>
      )}
      <figcaption className="mt-2 text-center text-xs text-fd-muted-foreground">
        {mode === 'blank' ? t.guitarBlank : t.guitarNames}
      </figcaption>
    </figure>
  );
}
