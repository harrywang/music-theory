import Image from 'next/image';
import { basePath } from '@/lib/shared';
import { cn } from '@/lib/utils';
import { labels } from '@/lib/labels';

// This site's source. Not published yet: update this when the repo goes up.
export const REPO_URL = 'https://github.com/harrywang/music-theory';

/** "Made by Harry Wang" with a GitHub link, as on the imap-mcp site. */
export function SiteFooter({ className, lang }: { className?: string; lang?: string }) {
  const t = labels(lang);
  return (
    <footer className={cn('flex items-center justify-center gap-1 text-sm text-muted-foreground', className)}>
      <a
        href={REPO_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.viewSource}
        title={t.viewSource}
        className="inline-flex items-center justify-center rounded-full p-1 transition-colors hover:bg-muted"
      >
        <Image src={`${basePath}/github.svg`} alt="GitHub" width={20} height={20} className="dark:invert" />
      </a>
      <span>
        {t.madeBy}{lang?.startsWith('zh') ? '' : ' '}
        <a
          href="https://harrywang.me/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 transition-colors hover:text-foreground"
        >
          Harry Wang
        </a>
      </span>
    </footer>
  );
}
