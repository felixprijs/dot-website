export interface UpcomingEvent {
  title: string;
  date: string;
  companies: string[];
  image: string;
}

// Edit this array each year to update the Events page without touching layout.
// Keep events in chronological order by date.
export const upcomingEvents: UpcomingEvent[] = [
  {
    title: 'Company Day I',
    date: 'February 11th 2026',
    companies: ['Seaway7', 'Subsea7', 'Boskalis', 'Smulders', 'DEME', 'OWL'],
    image: '/images/events-companyday1.png',
  },
  {
    title: 'Company Dinner I',
    date: 'March 10th 2026',
    companies: ['Van Oord', 'Helin', 'Cowaves'],
    image: '/images/events-companydinner1.jpg',
  },
  {
    title: 'Company Day II',
    date: 'April 24th 2026',
    companies: ['Gusto MSC', 'Jan de Nul', 'Jumbo', 'Allseas', 'Iv'],
    image: '/images/events-companyday2.jpg',
  },
];
