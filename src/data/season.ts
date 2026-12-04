/**
 * Update this file when the school year or recruitment cycle changes.
 * Home and Events read from here so seasonal CTAs stay in one place.
 */
export type SeasonMode = 'quiet' | 'recruitment' | 'active';

export type NextEvent = {
  title: string;
  dateLabel: string;
  location?: string;
  /** Optional deep link (events page, form, calendar, etc.) */
  href?: string;
  /** Button label when href is set (defaults to Details) */
  ctaLabel?: string;
};

export const siteSeason: {
  mode: SeasonMode;
  /** Set when the next GM / public event is confirmed */
  nextEvent: NextEvent | null;
} = {
  mode: 'active',
  nextEvent: {
    title: 'SEAsgiving',
    dateLabel: 'Wed, Nov. 18 · 6–9 PM',
    location: 'CKC Warring, Wilkinson Room',
    href: '/events',
  },
};

/** SEAM mentor applications: Home shows a popup until the end of Sun, Jan. 31, 2027 (Pacific). */
export const seamMentorRecruiting = {
  closesAt: new Date('2027-02-01T08:00:00Z'),
  dismissKey: 'seam_mentor_dismissed_2027',
};
