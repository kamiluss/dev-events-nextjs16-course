export type EventItem = {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
};



export const events: EventItem[] = [
  {
    title: "React Conf 2026",
    image: "/images/event1.png",
    slug: "react-conf-2026",
    location: "Henderson, Nevada",
    date: "May 15-16, 2026",
    time: "9:00 AM - 6:00 PM PST"
  },
  {
    title: "Next.js Conf",
    image: "/images/event2.png",
    slug: "nextjs-conf-2026",
    location: "San Francisco, CA",
    date: "October 24, 2026",
    time: "10:00 AM - 5:00 PM PST"
  },
  {
    title: "GitHub Universe 2026",
    image: "/images/event3.png",
    slug: "github-universe-2026",
    location: "San Francisco, CA",
    date: "November 10-11, 2026",
    time: "9:00 AM - 7:00 PM PST"
  },
  {
    title: "Google I/O Extended",
    image: "/images/event4.png",
    slug: "google-io-extended-2026",
    location: "Mountain View, CA",
    date: "May 18-20, 2026",
    time: "8:00 AM - 8:00 PM PST"
  },
  {
    title: "TechCrunch Disrupt 2026",
    image: "/images/event5.png",
    slug: "techcrunch-disrupt-2026",
    location: "San Francisco, CA",
    date: "September 21-23, 2026",
    time: "9:00 AM - 6:00 PM PST"
  },
  {
    title: "AWS re:Invent 2026",
    image: "/images/event6.png",
    slug: "aws-reinvent-2026",
    location: "Las Vegas, NV",
    date: "November 30 - December 4, 2026",
    time: "8:00 AM - 7:00 PM PST"
  }
];
