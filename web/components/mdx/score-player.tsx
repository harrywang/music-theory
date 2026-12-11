'use client';

import { useEffect, useRef, useState } from 'react';
import { Download, Gauge, Loader2, Maximize2, Minimize2, Pause, Play, Repeat, Square, Timer } from 'lucide-react';
import { cn } from '@/lib/utils';
import { OriginalFigure } from '@/components/mdx/original-figure';
import { useI18n } from 'fumadocs-ui/contexts/i18n';
import { labels } from '@/lib/labels';

// alphaTab is loaded from /public/alphatab (copied there by scripts/sync-content.mjs) rather
// than bundled: its worker and audio worklet need a plain script URL to start from.
const BASE = '/alphatab';
const SCRIPT = `${BASE}/alphaTab.min.js`;

// Standard notation only, played on piano. A block that starts its own \\track (e.g. a grand staff)
// supplies its own header.
const HEADER = `\\track "Piano" \\instrument 0
\\staff {score}
`;
const header = (tex: string) => (/\\track\b/.test(tex) ? '' : HEADER);

type Api = any;

let scriptPromise: Promise<any> | null = null;
function loadAlphaTab(): Promise<any> {
  const w = window as any;
  if (w.alphaTab) return Promise.resolve(w.alphaTab);
  scriptPromise ??= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = SCRIPT;
    s.onload = () => resolve(w.alphaTab);
    s.onerror = reject;
    document.head.appendChild(s);
  });
  return scriptPromise;
}

// Only one exercise plays at a time; switching releases the previous synthesizer.
let active: { api: Api; release: () => void } | null = null;

const abs = (path: string) => new URL(path, window.location.href).href;

const SPEEDS = [0.5, 0.75, 1, 1.25];

function colors(dark: boolean) {
  const main = dark ? '#e4e4e7' : '#18181b';
  const soft = dark ? '#52525b' : '#a1a1aa';
  return {
    mainGlyphColor: main,
    secondaryGlyphColor: soft,
    staffLineColor: soft,
    barSeparatorColor: soft,
    barNumberColor: soft,
    scoreInfoColor: main,
  };
}

// alphaTab marks every score's first note with a default dynamic: draw dynamics only for scores that set them
// ({dy p}, {dy ff} ...), such as the dynamics figures.
const SHOWS_DYNAMICS = /\bdy\s+[pmf]+\b/;

export function ScorePlayer({ tex, image, alt }: { tex: string; image?: string; alt?: string }) {
  const t = labels(useI18n().locale);
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const api = useRef<Api>(null);
  const pendingPlay = useRef(false);
  const [rendered, setRendered] = useState(false);
  const [loading, setLoading] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [loop, setLoop] = useState(false);
  const [metronome, setMetronome] = useState(false);
  const [countIn, setCountIn] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [full, setFull] = useState(false);

  // Full screen is a fixed overlay (works on iOS too, where element fullscreen is unavailable).
  useEffect(() => {
    if (!full) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setFull(false);
    document.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [full]);

  // Bigger notation in full screen, for reading from a music stand distance.
  useEffect(() => {
    const a = api.current;
    if (!a) return;
    a.settings.display.scale = full ? 1.4 : 0.85;
    a.updateSettings();
    a.render();
  }, [full]);

  function toggleFull() {
    setFull(!full);
  }

  // Render lazily when the exercise scrolls near the viewport, without audio.
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    void loadAlphaTab(); // start the download right away; rendering waits for visibility
    let disposed = false;
    let themeObserver: MutationObserver | undefined;
    const io = new IntersectionObserver(
      async (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        try {
          const alphaTab = await loadAlphaTab();
          if (disposed || !view.current) return;
          const dark = document.documentElement.classList.contains('dark');
          const a = new alphaTab.AlphaTabApi(view.current, {
            // Render on the main thread: one worker per player (dozens per page) costs far more than
            // laying out a few bars.
            core: { fontDirectory: abs(`${BASE}/font/`), scriptFile: abs(SCRIPT), tex: true, useWorkers: false },
            display: { scale: 0.85, padding: [8, 8, 8, 8], justifyLastSystem: true, resources: colors(dark) },
            notation: { elements: { scoreTitle: false, scoreSubTitle: false, trackNames: false, guitarTuning: false, effectDynamics: SHOWS_DYNAMICS.test(tex), effectTempo: false } },
            player: {
              playerMode: 'Disabled',
              soundFont: abs(`${BASE}/sonivox.sf2`),
              scrollMode: 'Off',
              enableCursor: true,
              enableAnimatedBeatCursor: true,
            },
          });
          api.current = a;
          a.renderFinished.on(() => setRendered(true));
          a.error.on((e: Error) => setError(String(e?.message ?? e)));
          a.playerReady.on(() => {
            setLoading(false);
            if (pendingPlay.current) {
              pendingPlay.current = false;
              a.play();
            }
          });
          a.playerStateChanged.on((e: { state: number }) => setPlaying(e.state === 1));
          a.tex(header(tex) + tex);
          themeObserver = new MutationObserver(() => {
            const d = document.documentElement.classList.contains('dark');
            Object.assign(a.settings.display.resources, toColors(alphaTab, colors(d)));
            a.updateSettings();
            a.render();
          });
          themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
        } catch (e) {
          setError(String(e));
        }
      },
      { rootMargin: '1200px' },
    );
    io.observe(el);
    return () => {
      disposed = true;
      io.disconnect();
      themeObserver?.disconnect();
      if (active?.api === api.current) active = null;
      api.current?.destroy();
      api.current = null;
    };
  }, [tex]);

  function release() {
    const a = api.current;
    if (!a) return;
    a.stop();
    a.settings.player.playerMode = 0; // Disabled
    a.updateSettings();
    setPlaying(false);
  }

  function togglePlay() {
    const a = api.current;
    if (!a) return;
    if (active && active.api !== a) {
      active.release();
      active = null;
    }
    active = { api: a, release };
    if (a.isReadyForPlayback) {
      a.playPause();
      return;
    }
    // First play: start the synthesizer, then play once the soundfont is loaded.
    setLoading(true);
    pendingPlay.current = true;
    a.settings.player.playerMode = 1; // EnabledAutomatic
    a.updateSettings();
    a.isLooping = loop;
    a.metronomeVolume = metronome ? 1 : 0;
    a.countInVolume = countIn ? 1 : 0;
    a.playbackSpeed = speed;
  }

  function stop() {
    api.current?.stop();
  }

  useEffect(() => {
    if (api.current) api.current.isLooping = loop;
  }, [loop]);
  useEffect(() => {
    if (api.current) api.current.metronomeVolume = metronome ? 1 : 0;
  }, [metronome]);
  useEffect(() => {
    if (api.current) api.current.countInVolume = countIn ? 1 : 0;
  }, [countIn]);
  useEffect(() => {
    if (api.current) api.current.playbackSpeed = speed;
  }, [speed]);

  const btn =
    'inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors hover:bg-fd-accent disabled:opacity-50';
  const on = 'bg-fd-primary text-fd-primary-foreground hover:bg-fd-primary/90 border-fd-primary';

  return (
    <figure ref={host} className={cn(
        'not-prose my-6 overflow-hidden rounded-xl border bg-fd-card',
        full && 'fixed inset-0 z-[100] my-0 flex flex-col rounded-none border-0 bg-fd-background',
      )}>
      <div className="flex flex-wrap items-center gap-2 border-b bg-fd-muted/40 px-3 py-2">
        <button type="button" className={cn(btn, on)} onClick={togglePlay} disabled={!rendered} aria-label={playing ? t.pause : t.play}>
          {loading ? <Loader2 className="size-3.5 animate-spin" /> : playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
          {playing ? t.pause : t.play}
        </button>
        <button type="button" className={btn} onClick={stop} disabled={!rendered} aria-label={t.stop}>
          <Square className="size-3.5" />
        </button>
        <button type="button" className={cn(btn, loop && on)} onClick={() => setLoop(!loop)} aria-pressed={loop}>
          <Repeat className="size-3.5" /> {t.loop}
        </button>
        <button type="button" className={cn(btn, metronome && on)} onClick={() => setMetronome(!metronome)} aria-pressed={metronome}>
          <Timer className="size-3.5" /> {t.metronome}
        </button>
        <button type="button" className={cn(btn, countIn && on)} onClick={() => setCountIn(!countIn)} aria-pressed={countIn}>
          {t.countIn}
        </button>
        <label className={cn(btn, 'cursor-pointer')}>
          <Gauge className="size-3.5" />
          <span className="sr-only">{t.speed}</span>
          <select
            className="bg-transparent outline-none"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
          >
            {SPEEDS.map((s) => (
              <option key={s} value={s}>
                {Math.round(s * 100)}%
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className={cn(btn, 'ml-auto')}
          onClick={() => api.current?.downloadMidi()}
          disabled={!rendered}
          title={t.midi}
        >
          <Download className="size-3.5" /> MIDI
        </button>
        <button type="button" className={btn} onClick={toggleFull} title={full ? t.exitFull : t.full} aria-label={full ? t.exitFull : t.full}>
          {full ? <Minimize2 className="size-3.5" /> : <Maximize2 className="size-3.5" />}
        </button>
      </div>
      <div className={cn('relative min-h-24 overflow-x-auto', full && 'flex-1 overflow-y-auto px-[4vw] py-6')}>
        <div ref={view} />
        {!rendered && !error && (
          <div className="absolute inset-0 flex items-center justify-center text-xs text-fd-muted-foreground">
            <Loader2 className="mr-2 size-4 animate-spin" /> {t.loadingNotation}
          </div>
        )}
        {error && <p className="p-3 text-xs text-red-600">{error}</p>}
      </div>
      {image && !full && <OriginalFigure src={image} alt={alt} />}
    </figure>
  );
}

function toColors(alphaTab: any, c: Record<string, string>) {
  return Object.fromEntries(Object.entries(c).map(([k, v]) => [k, alphaTab.model.Color.fromJson(v)]));
}


