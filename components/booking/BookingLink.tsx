import { ButtonLink } from '@/components/ui/Button';
import { siteConfig } from '@/lib/site-config';

/**
 * Calendar-booking integration point.
 *
 * Today: if NEXT_PUBLIC_BOOKING_URL is set (e.g. a Cal.com or Calendly scheduling page), a
 * "Schedule a call" link is shown; availability and confirmations come from that provider only.
 * If it is not set, nothing is rendered — the site never displays invented slots.
 *
 * Future: replace this component with the provider's inline embed (e.g. @calcom/embed-react)
 * without touching the Contact section layout.
 */
export function BookingLink() {
  if (!siteConfig.bookingUrl) return null;
  return (
    <ButtonLink href={siteConfig.bookingUrl} target="_blank" rel="noopener noreferrer" variant="gold" arrow>
      Schedule a call<span className="sr-only"> (opens the booking page in a new tab)</span>
    </ButtonLink>
  );
}
