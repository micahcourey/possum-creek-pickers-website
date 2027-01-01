export interface ShowItem {
  id: string;
  /** ISO date string (YYYY-MM-DD) used for sorting and grouping upcoming vs. past shows */
  isoDate: string;
  date: string;
  formattedDate: {
    month: string;
    day: string;
    year: string;
    dayOfWeek?: string;
  };
  time?: string;
  venue: string;
  city: string;
  state: string;
  ticketUrl?: string;
  status?: "Upcoming" | "Past Show" | "Sold Out" | "Free Show" | "Festival" | "Private Event";
  notes?: string;
}

export const shows: ShowItem[] = [
  {
    id: "2026-11-07-redbank-porch-fest",
    isoDate: "2026-11-07",
    date: "Nov 7th, 2026",
    formattedDate: {
      month: "NOV",
      day: "07",
      year: "2026",
      dayOfWeek: "SAT"
    },
    venue: "Redbank Porch Fest",
    city: "Red Bank",
    state: "TN",
    status: "Festival"
  },
  {
    id: "2026-10-24-ibma-pickin-in-the-park",
    isoDate: "2026-10-24",
    date: "Oct 24th, 2026",
    formattedDate: {
      month: "OCT",
      day: "24",
      year: "2026",
      dayOfWeek: "SAT"
    },
    venue: "IBMA Pickin’ in the Park",
    city: "Chattanooga",
    state: "TN",
    status: "Festival"
  },
  {
    id: "2026-10-08-urban-stack",
    isoDate: "2026-10-08",
    date: "Oct 8th, 2026",
    formattedDate: {
      month: "OCT",
      day: "08",
      year: "2026",
      dayOfWeek: "THU"
    },
    venue: "Urban Stack",
    city: "Chattanooga",
    state: "TN"
  },
  {
    id: "2026-09-03-urban-stack",
    isoDate: "2026-09-03",
    date: "Sep 3rd, 2026",
    formattedDate: {
      month: "SEP",
      day: "03",
      year: "2026",
      dayOfWeek: "THU"
    },
    venue: "Urban Stack",
    city: "Chattanooga",
    state: "TN"
  },
  {
    id: "2026-08-16-soddy-daisy-private-party",
    isoDate: "2026-08-16",
    date: "Aug 16th, 2026",
    formattedDate: {
      month: "AUG",
      day: "16",
      year: "2026",
      dayOfWeek: "SUN"
    },
    venue: "Private Party",
    city: "Soddy Daisy",
    state: "TN",
    status: "Private Event"
  },
  {
    id: "2026-08-06-urban-stack",
    isoDate: "2026-08-06",
    date: "Aug 6th, 2026",
    formattedDate: {
      month: "AUG",
      day: "06",
      year: "2026",
      dayOfWeek: "THU"
    },
    time: "7:00 PM",
    venue: "Urban Stack",
    city: "Chattanooga",
    state: "TN",
    notes: "Live Acoustic Bluegrass Session"
  },
  {
    id: "2026-07-23-soddy-daisy-private-party",
    isoDate: "2026-07-23",
    date: "Jul 23rd, 2026",
    formattedDate: {
      month: "JUL",
      day: "23",
      year: "2026",
      dayOfWeek: "THU"
    },
    venue: "Private Party",
    city: "Soddy Daisy",
    state: "TN",
    status: "Private Event"
  },
  {
    id: "2026-07-16-urban-stack",
    isoDate: "2026-07-16",
    date: "Jul 16th, 2026",
    formattedDate: {
      month: "JUL",
      day: "16",
      year: "2026",
      dayOfWeek: "THU"
    },
    venue: "Urban Stack",
    city: "Chattanooga",
    state: "TN"
  }
];
