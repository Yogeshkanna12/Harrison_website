import type { ServiceId } from '@/lib/site-config';

const paths: Record<ServiceId, string> = {
  events: 'M4 20V9l8-5 8 5v11M9 20v-6h6v6M3 20h18',
  networking: 'M6 7a2 2 0 1 0 0-.01M18 7a2 2 0 1 0 0-.01M12 18a2 2 0 1 0 0-.01M7.5 8.5l3.5 7.5M16.5 8.5L13 16M8 7h8',
  meetings: 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3 2.2-5 5-5s5 2 5 5M11 20c0-3 2.2-5 5-5s5 2 5 5',
  presentations: 'M3 4h18M5 4v10h14V4M12 14v3M8 21l4-4 4 4M8.5 10.5l2.5-2.5 2 2 3-3',
  introductions: 'M3 12h6l3-3 3 3h6M9 12l3 3 3-3M5 8l-2 4 2 4M19 8l2 4-2 4',
  partnerships: 'M8 12l2.5 2.5a2 2 0 0 0 2.8 0L19 9M3 9l4-4 4 2 3-2 4 4M3 9l5 7M21 9l-3 5',
  market: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5M8 11h6M11 8v6',
  representation: 'M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
};

export function ServiceIcon({ id, className = '' }: { id: ServiceId; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[id]} />
    </svg>
  );
}
