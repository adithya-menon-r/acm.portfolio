// Upcoming events shown at the top of the Events page.
// An event is hidden automatically once its `endDate` has passed.
export type UpcomingEvent = {
  name: string;
  edition?: string;
  tagline: string;
  date: string; // e.g. "Wednesday, 6 January 2027"
  time: string;
  venue: string;
  endDate: string; // ISO date-time; the event disappears after this
  poster: string;
  highlights?: { title: string; detail: string }[];
  registerUrl?: string;
};

export const upcomingEvents: UpcomingEvent[] = [
  {
    name: "Builders Showcase",
    edition: "First Edition",
    tagline: "Join us for a fun evening of live demos and idea swapping.",
    date: "Wednesday, 6 January 2027",
    time: "4:30 - 6:30 PM",
    venue: "Seminar Hall, Academic Block 3",
    endDate: "2027-01-06T18:30:00+05:30",
    poster: "/events/upcoming/builders-showcase-2027.jpg",
    highlights: [
      { title: "Codex credits", detail: "For every attendee" },
      {
        title: "Official OpenAI Builder NFC cards",
        detail: "A custom card for every builder",
      },
    ],
    registerUrl: "https://oasc-amrita.in",
  },
];
