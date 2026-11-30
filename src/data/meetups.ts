import type { ImageMetadata } from "astro";
import { members, type Member } from "./community";
import highLevelForBeginners from "../assets/meetups/highlevel-for-beginners.png";

interface Meetup {
  slug: string;
  title: string;
  summary: string;
  description: string[];
  topics?: string[];
  speakers?: Member[];
  host?: Member;
  artwork: ImageMetadata;
  artworkAlt: string;
  status: "upcoming" | "completed";
  /** ISO 8601 date, or date and time with an explicit UTC offset. */
  startsAt?: string;
  duration?: string;
  capacity?: number;
  location?: string;
  registrationUrl?: string;
}

const mehedi = members.find((member) => member.slug === "mehedi-sharif");

// Keep each entry and its slug after the session. Set its status to "completed"
// to move it into the archive, and add new sessions as separate entries.
export const meetups: Meetup[] = [
  {
    slug: "getting-started-with-gohighlevel",
    title: "Getting started with GoHighLevel",
    summary:
      "Find out what GHL is, what to learn first, and how to find your first client.",
    description: [
      "People who are new to HighLevel or curious about it often ask us what it is, how to learn it, and how it can benefit them. We see these questions all the time in the community and in our inboxes.",
      "That’s why we’re hosting this meetup. We’ll talk about how HighLevel works, how its ecosystem fits together, and where to start learning. If you’re switching from another industry or you’ve started learning from friends and want to build a career with HighLevel, this session is for you. Join us and let’s grow together.",
    ],
    topics: [
      "What is GHL?",
      "What should you learn first?",
      "How can you learn it?",
      "How do you find your first client?",
    ],
    speakers: [1, 2].map((number) => ({
      slug: `getting-started-with-gohighlevel-speaker-${number}`,
      name: "To be announced",
      role: "",
      about: "",
      links: [],
    })),
    host: mehedi && {
      ...mehedi,
      about: "",
      links: [],
      photoFile: {
        src: "/images/community/mehedi-sharif-400.png",
        width: 400,
        height: 463,
        fit: "contain",
      },
      focus: "center bottom",
      alt: "Mehedi Sharif",
    },
    artwork: highLevelForBeginners,
    artworkAlt: "HighLevel for Beginners meetup poster. Limited to 20 people.",
    status: "upcoming",
    duration: "1 hour",
    capacity: 20,
    location: "Online",
    registrationUrl:
      "https://api.megamindcrm.com/widget/form/ZqtA3DIo25841xI4zZDv",
  },
];

export function formatMeetupDate(startsAt: string) {
  const hasTime = startsAt.includes("T");
  const date = new Intl.DateTimeFormat("en-BD", {
    dateStyle: "medium",
    timeStyle: hasTime ? "short" : undefined,
    timeZone: "Asia/Dhaka",
  }).format(new Date(startsAt));
  return hasTime ? `${date} (Bangladesh time)` : date;
}
