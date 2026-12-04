import {
  LuContactRound,
  LuHandshake,
  LuMessagesSquare,
  LuPresentation,
  LuTicketCheck,
} from "react-icons/lu";
import type { Member } from "./community";

export const name = "HighLevel Bangladesh Mastermind";
export const lead =
  "A private mastermind for HighLevel builders who want to grow.";
export const applicationUrl =
  "https://api.megamindcrm.com/widget/form/CGSe0dexsjTlbGqSQU9D";

export const joinSteps = [
  {
    title: "Apply",
    description:
      "Tell us about your HighLevel experience and what you’re building.",
  },
  {
    title: "Have a quick call",
    description: "If it looks like a fit, we’ll set up a short call.",
  },
  {
    title: "Join",
    description: "Get access to the group and the date of the next session.",
  },
];

export const profileGroups: {
  id: string;
  title: string;
  accent: "green" | "blue";
  emptyName: string;
  minimumCards: number;
  people: Member[];
}[] = [
  {
    id: "guests",
    title: "Who are the guest experts?",
    accent: "blue",
    emptyName: "Guest to be announced",
    minimumCards: 6,
    people: [
      {
        slug: "danny-clarke",
        name: "Danny Clarke",
        role: "Founder, Easy Peasy Business (UK)",
        about:
          "Danny is the founder of Freedom By Design, teaching HighLevel agency owners how to build real, recurring revenue. He grew his own white-label SaaS to 1,400+ users using his own blueprint, and has spoken internationally, including as a Leading Voice at SaaSPRENEUR Live in London.",
        photoFile: {
          src: "/images/community/danny-clarke.webp",
          width: 640,
          height: 640,
        },
        focus: "center top",
        alt: "Danny Clarke, founder of Easy Peasy Business",
        links: [
          {
            label: "Facebook",
            url: "https://www.facebook.com/dannyclarkepersonal",
          },
        ],
      },
      {
        slug: "arham-abid",
        name: "Arham Abid",
        role: "Founder and CEO of GHLStarboys",
        about:
          "Built a HighLevel virtual assistant and fulfillment company that serves 1,200+ marketing agencies and HighLevel SaaS resellers. He also founded Rozi Academy.",
        photoFile: {
          src: "/images/community/arham-abid.png",
          width: 447,
          height: 447,
        },
        alt: "Arham Abid",
        links: [],
      },
      {
        slug: "dillon-strickland",
        name: "Dillon Strickland",
        role: "Founder, GHL Brands (San Antonio, Texas, USA)",
        about:
          "Dillon owns multiple brands under GHL Brands, a group of white-label services for HighLevel agencies and SaaS resellers, including GHLsocial, GHLsites, and GHLAdmins. Above all, he is a top salesperson. Through his white-label sales support, he joins sales calls on behalf of agencies and turns their leads into paying customers.",
        photoFile: {
          src: "/images/community/dillon-strickland.webp",
          width: 400,
          height: 400,
        },
        alt: "Dillon Strickland",
        links: [],
      },
      {
        slug: "joshua-sanderford",
        name: "Joshua Sanderford",
        role: "Founder, Josh Ads (Waco, Texas, USA)",
        about:
          "Joshua left his 9-to-5 agency job in 2021 to build a local SaaS business on HighLevel. He signed up 60+ local clients in his own city, and now works full-time coaching agencies and building custom HighLevel setups. His training videos and onboarding systems are used by 280+ agencies, and he has served 830+ businesses and agencies.",
        photoFile: {
          src: "/images/community/joshua-sanderford.webp",
          width: 640,
          height: 360,
        },
        alt: "Joshua Sanderford",
        links: [],
      },
      {
        slug: "rayhan-hossain",
        name: "Rayhan Hossain",
        role: "Creative Strategist and Copywriter",
        about:
          "Rayhan helps brands create and test ads that sell. He started in media buying in 2015, then moved into copywriting and creative strategy. His ads have helped generate $23M+ in sales from $12M+ in ad spend. One ad he wrote for Ancient Remedies crossed $1M in spend on its own.",
        photoFile: {
          src: "/images/community/rayhan-hossain.webp",
          width: 640,
          height: 717,
        },
        focus: "center 22%",
        alt: "Rayhan Hossain",
        links: [
          { label: "LinkedIn", url: "https://www.linkedin.com/in/rayhossain/" },
        ],
      },
    ],
  },
  {
    id: "members",
    title: "Members",
    accent: "green",
    emptyName: "Member to be announced",
    minimumCards: 20,
    people: [
      {
        slug: "mehedi-sharif",
        name: "Mehedi Sharif",
        role: "Mastermind host",
        about: "HighLevel Bangladesh chapter leader.",
        photoFile: {
          src: "/images/community/mehedi-sharif-400.png",
          width: 400,
          height: 463,
          fit: "contain",
        },
        focus: "center bottom",
        alt: "Mehedi Sharif",
        verified: true,
        links: [
          {
            label: "Founder of GHLMegaminds.com",
            url: "https://ghlmegaminds.com/",
          },
        ],
      },
      {
        slug: "farhad-hossen",
        name: "Farhad Hossen",
        role: "Certified HighLevel Admin",
        about: "Partner at GHL Megaminds.",
        photoFile: {
          src: "/images/community/farhad-hossen.webp",
          width: 640,
          height: 758,
        },
        focus: "center 20%",
        alt: "Farhad Hossen",
        verified: true,
        links: [
          {
            label: "HighLevel profile",
            url: "https://directory.gohighlevel.com/bangladesh/dhaka/certified-admins/farhad-hossen",
          },
        ],
      },
      {
        slug: "tareq-mahmud",
        name: "Tareq Mahmud",
        role: "Founder of FunnelCare",
        about:
          "Since 2019, Tareq has helped businesses automate their operations with HighLevel and developed custom apps for workflows and integrations the platform doesn’t support natively.",
        photoFile: {
          src: "/images/community/tareq-mahmud.webp",
          width: 640,
          height: 824,
          fit: "contain",
        },
        focus: "center bottom",
        alt: "Tareq Mahmud, founder of FunnelCare",
        verified: true,
        links: [],
      },
      {
        slug: "anis-mahmud-anik",
        name: "Anis Mahmud Anik",
        role: "HighLevel Certified Admin",
        about:
          "Former Team Lead and Voice of Business Inspection BD. Built Business Inspection BD into Bangladesh’s first business content venture. Now bringing that systems thinking to growing businesses on HighLevel.",
        photoFile: {
          src: "/images/community/anis-mahmud-anik.webp",
          width: 640,
          height: 569,
        },
        focus: "center 25%",
        alt: "Anis Mahmud Anik",
        verified: true,
        links: [],
      },
      {
        slug: "nazmul-hasan",
        name: "Nazmul Hasan (Naz)",
        role: "",
        about:
          "Founder & CEO of HighImpct & REACH (reachinfiniti.com). He is also recognized as a Goldpreneur by GoHighLevel.",
        photoFile: {
          src: "/images/community/nazmul-hasan.webp",
          width: 640,
          height: 640,
          fit: "contain",
        },
        focus: "center bottom",
        alt: "Nazmul Hasan (Naz), founder and CEO of HighImpct and REACH",
        links: [
          { label: "LinkedIn", url: "https://www.linkedin.com/in/thinknaz/" },
        ],
      },
    ],
  },
];

export const guestTopics: Record<string, string> = {
  "danny-clarke":
    "How he grew his SaaS business from zero, and how to grow without working longer hours.",
  "arham-abid":
    "How to build a VA and fulfillment business like his: hiring the team, serving clients and keeping them.",
  "dillon-strickland":
    "How to turn sales calls into paying HighLevel clients, and how agencies can use white-label services to sell more and scale faster.",
  "joshua-sanderford":
    "How to land local clients through your own network, using his “Review Card” and “Gift Them” methods, and how to launch and grow a local HighLevel agency step by step.",
  "rayhan-hossain":
    "How to run ads that sell, and how to grow a business with paid advertising.",
};

export const benefits = [
  {
    title: "A live expert session every month",
    Icon: LuPresentation,
    color: "blue",
    points: [
      "Experts from Bangladesh and around the world teach what they’ve actually built themselves.",
      "Every session ends with a live Q&A, so you get answers for your own business.",
    ],
  },
  {
    title: "A private members-only group",
    Icon: LuMessagesSquare,
    color: "green",
    points: [
      "Stay connected with people building in the HighLevel space.",
      "Share ideas, get feedback and never get stuck alone.",
    ],
  },
  {
    title: "Face-to-face meetups",
    Icon: LuTicketCheck,
    color: "yellow",
    points: [
      "Meet other members in person, swap ideas and find collaboration opportunities that turn into real partnerships.",
    ],
  },
  {
    title: "Bi-weekly town hall meetings",
    Icon: LuMessagesSquare,
    color: "green",
    points: [
      "A private call for members only.",
      "Share your ideas and challenges, and figure out solutions together.",
    ],
  },
  {
    title: "Your profile on ghlbangladesh.com",
    Icon: LuContactRound,
    color: "blue",
    points: [
      "Get listed on the website, showcase your offerings and build credibility.",
    ],
  },
  {
    title: "Client referrals and partnerships",
    Icon: LuHandshake,
    color: "yellow",
    points: [
      "When a member can’t take a job, or a project is too big for one team, members collaborate to deliver it.",
      "Win work you couldn’t take on alone.",
    ],
  },
];
