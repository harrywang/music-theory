'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { playMidi } from '@/lib/synth';
import { OriginalFigure } from '@/components/mdx/original-figure';
import { useI18n } from 'fumadocs-ui/contexts/i18n';
import { labels as uiLabels } from '@/lib/labels';

// A drawn piano keyboard. `mode="labels"` shows every name (black keys: flat over sharp; the
// enharmonic white-key names E♯ C♭ B♯ F♭ above their keys). `mode="blank"` hides the names: click a
// key to hear it and see its name, which is the point of the exercise. Every key plays its note.

const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
const SEMI: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const ENHARMONIC_WHITE: Record<string, string> = { F: 'E♯', C: 'B♯', E: 'F♭', B: 'C♭' };
const BLACK_AFTER = new Set(['C', 'D', 'F', 'G', 'A']);
const SHARP_FLAT: Record<string, [string, string]> = {
  C: ['C♯', 'D♭'],
  D: ['D♯', 'E♭'],
  F: ['F♯', 'G♭'],
  G: ['G♯', 'A♭'],
  A: ['A♯', 'B♭'],
};

type Key = { midi: number; label: string; sharp?: string; flat?: string; alt?: string };

function parse(note: string) {
  const m = /^([A-G])(\d)$/.exec(note);
  if (!m) throw new Error(`bad note ${note}`);
  return { letter: m[1], octave: Number(m[2]) };
}

function build(from: string, to: string) {
  const a = parse(from);
  const b = parse(to);
  const whites: Key[] = [];
  const blacks: (Key & { index: number })[] = [];
  let li = LETTERS.indexOf(a.letter);
  let oct = a.octave;
  for (;;) {
    const letter = LETTERS[li];
    const midi = 12 * (oct + 1) + SEMI[letter];
    whites.push({ midi, label: letter, alt: ENHARMONIC_WHITE[letter] });
    const last = letter === b.letter && oct === b.octave;
    if (!last && BLACK_AFTER.has(letter)) {
      const [sharp, flat] = SHARP_FLAT[letter];
      blacks.push({ midi: midi + 1, label: `${sharp}/${flat}`, sharp, flat, index: whites.length - 1 });
    }
    if (last) break;
    li = (li + 1) % 7;
    if (li === 0) oct++;
  }
  return { whites, blacks };
}

// mode="book": names as the book prints them (white keys by letter, black keys sharp over flat),
// without the enharmonic white-key names.
export function Piano({
  from = 'F3',
  to = 'B5',
  mode = 'labels',
  image,
  alt,
}: {
  from?: string;
  to?: string;
  mode?: 'labels' | 'blank' | 'book';
  image?: string;
  alt?: string;
}) {
  const { whites, blacks } = build(from, to);
  const [shown, setShown] = useState<Set<number>>(new Set());
  const [active, setActive] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const t = uiLabels(useI18n().locale);
  const labels = mode !== 'blank';
  const alts = mode === 'labels';

  function press(midi: number) {
    playMidi(midi);
    setActive(midi);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setActive(null), 250);
    if (!labels) setShown((s) => new Set(s).add(midi));
  }

  const W = 100 / whites.length; // white key width, % of keyboard
  const visible = (midi: number) => labels || shown.has(midi);

  return (
    <figure className="not-prose my-6">
      <div className="overflow-x-auto rounded-xl border bg-fd-card p-3">
        <div className="relative mx-auto h-44 min-w-[640px] select-none sm:h-52">
          {whites.map((k, i) => (
            <button
              key={k.midi}
              type="button"
              onClick={() => press(k.midi)}
              aria-label={k.label}
              className={cn(
                'absolute top-0 bottom-0 flex flex-col items-center justify-end gap-0.5 rounded-b-md border border-zinc-300 bg-white pb-2 text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-600',
                active === k.midi && 'bg-fd-primary/20 hover:bg-fd-primary/20',
              )}
              style={{ left: `${i * W}%`, width: `${W}%` }}
            >
              {visible(k.midi) && alts && k.alt && <span className="text-[10px] text-zinc-500">{k.alt}</span>}
              {visible(k.midi) && <span className="text-sm font-semibold">{k.label}</span>}
            </button>
          ))}
          {blacks.map((k) => (
            <button
              key={k.midi}
              type="button"
              onClick={() => press(k.midi)}
              aria-label={k.label}
              className={cn(
                'absolute top-0 z-10 flex h-[60%] flex-col items-center justify-end rounded-b-md bg-zinc-900 pb-1.5 text-[10px] leading-tight font-medium text-white shadow-md transition-colors hover:bg-zinc-700 dark:bg-zinc-950 dark:ring-1 dark:ring-zinc-600',
                active === k.midi && 'bg-fd-primary hover:bg-fd-primary',
              )}
              style={{ left: `${(k.index + 1) * W - W * 0.3}%`, width: `${W * 0.6}%` }}
            >
              {visible(k.midi) && (
                <>
                  <span>{alts ? k.flat : k.sharp}</span>
                  <span>{alts ? k.sharp : k.flat}</span>
                </>
              )}
            </button>
          ))}
        </div>
      </div>
      {image && (
        <div className="mt-2 overflow-hidden rounded-xl border">
          <OriginalFigure src={image} alt={alt} />
        </div>
      )}
      <figcaption className="mt-2 text-center text-xs text-fd-muted-foreground">
        {labels ? t.pianoLabels : t.pianoBlank}
      </figcaption>
    </figure>
  );
}

