import type { ImageMetadata } from "astro";
import { members, type Member } from "./community";
import arhamAbidBanner from "../assets/meetups/arham-abid.webp";
import arhamAbidShareBanner from "../assets/meetups/e2-arham-abid-mehedi-sharif.webp";
import hasibAshadGuest from "../assets/meetups/hasib-ashad-guest.png";

interface Meetup {
  slug: string;
  title: string;
  summary: string;
  description: string[];
  presentation?: { title: string; url: string };
  topics?: string[];
  guest?: {
    name: string;
    role: string;
    bio: string;
    youtubeUrl?: string;
  };
  host?: Member;
  artwork: ImageMetadata;
  artworkAlt: string;
  shareImage?: { src: ImageMetadata; alt: string };
  status: "upcoming" | "completed";
  /** ISO 8601 date, or date and time with an explicit UTC offset. */
  startsAt?: string;
  duration?: string;
  capacity?: number;
  location?: string;
  registrationUrl?: string;
}

const mehedi = members.find((member) => member.slug === "mehedi-sharif");

// Use the episode number and guest name for online meetup slugs (e.g. E1-hasib-ashad).
// Set its status to "completed"
// to move it into the archive, and add new sessions as separate entries.
export const meetups: Meetup[] = [
  {
    slug: "E2-arham-abid",
    title: "Online Meetup #2 with Arham Abid",
    summary:
      "Meet Arham Abid, CEO of GHLStarboys and a seven-figure SaaS and agency founder.",
    description: [
      "We’re starting 2027 with our second GoHighLevel Bangladesh Community Meetup. On January 8, Arham Abid will join the HighLevel Bangladesh Chapter online as our guest speaker.",
    ],
    topics: [
      "How Arham built GHLStarboys and what he learned along the way",
      "What global agencies look for and which HighLevel skills and services to focus on in 2027",
      "Advice for HighLevel professionals in Bangladesh, followed by a live Q&A",
    ],
    guest: {
      name: "Arham Abid",
      role: "CEO of GHLStarboys",
      bio: "Arham is a HighLevel SaaSpreneur and Marketplace Award winner. His team of 350+ has served 1,200+ agencies worldwide in the HighLevel space and trained and placed 1,000+ remote virtual assistants.",
    },
    artwork: arhamAbidBanner,
    shareImage: {
      src: arhamAbidShareBanner,
      alt: "HighLevel Bangladesh online meetup #2 with guest Arham Abid and host Mehedi Sharif, January 8 at 9 PM Bangladesh time.",
    },
    artworkAlt: "HighLevel Bangladesh Chapter online meetup #2 with Arham Abid, CEO of GHLStarboys.",
    status: "upcoming",
    startsAt: "2027-01-08T21:00:00+06:00",
    duration: "1 hour",
    location: "Online",
    registrationUrl:
      "https://api.megamindcrm.com/events/event-details/6b36257840d2cdaca39e4d57",
  },
  {
    slug: "E1-hasib-ashad",
    title: "Getting started with GoHighLevel",
    presentation: {
      title: "Paths to Monetize GoHighLevel Skills",
      url: "/downloads/paths-to-monetize-gohighlevel-skills.pdf",
    },
    summary:
      "Guest Hasib Ashad joined the community to discuss what to learn first in GoHighLevel and how to find a first client.",
    description: [
      "People who are new to HighLevel or curious about it often ask us what it is, how to learn it, and how it can benefit them. We see these questions all the time in the community and in our inboxes.",
      "At our December 11 online meetup, we explored how HighLevel works, where beginners can start learning, and how to turn those skills into a service for clients.",
    ],
    topics: [
      "What is GHL?",
      "What should you learn first?",
      "How can you learn it?",
      "How do you find your first client?",
    ],
    guest: {
      name: "Hasib Ashad",
      role: "GHL educator and digital agency owner",
      bio: "Hasib makes step-by-step videos on GHL setup, automatic lead follow-up, and paid ads.",
      youtubeUrl: "https://www.youtube.com/@ashhasib",
    },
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
    artwork: hasibAshadGuest,
    artworkAlt:
      "Hasib Ashad, guest at the GHL Bangladesh online meetup on Friday, December 11 at 9 PM Bangladesh time.",
    status: "completed",
    startsAt: "2026-12-11T21:00:00+06:00",
    duration: "1 hour",
    capacity: 100,
    location: "Online",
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
