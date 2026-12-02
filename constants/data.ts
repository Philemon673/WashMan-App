import { icons } from "@/constants/icon";
import {
  Briefcase,
  Globe,
  HelpCircle,
  ShieldCheck
} from "lucide-react-native";
import type { Post } from "./types";

export const PREVIEW_COUNT = 2;

export const tabs: AppTab[] = [
  { name: "index", title: "Home", icon: icons.home },
  { name: "wallet", title: "Wallet", icon: icons.wallet },
  { name: "activity", title: "Activity", icon: icons.activity },
  { name: "account", title: "Account", icon: icons.account },
];

export const HOME_USER = {
  name: "Adrian | JS Mastery",
};

export const HOME_BALANCE = {
  amount: 2489.48,
  nextRenewalDate: "2026-03-18T09:00:00.000Z",
};

export const UPCOMING_SUBSCRIPTIONS: UpcomingSubscription[] = [
  {
    id: "spotify",
    icon: icons.spotify,
    name: "Spotify",
    price: 5.99,
    currency: "USD",
    daysLeft: 2,
  },
  {
    id: "notion",
    icon: icons.notion,
    name: "Notion",
    price: 12.0,
    currency: "USD",
    daysLeft: 4,
  },
  {
    id: "figma",
    icon: icons.figma,
    name: "Figma",
    price: 15.0,
    currency: "USD",
    daysLeft: 6,
  },
];

export const HOME_SUBSCRIPTIONS: Subscription[] = [
  {
    id: "adobe-creative-cloud",
    icon: icons.adobe,
    name: "Adobe Creative Cloud",
    plan: "Teams Plan",
    category: "Design",
    paymentMethod: "Visa ending in 8530",
    status: "active",
    startDate: "2025-03-20T10:00:00.000Z",
    price: 77.49,
    currency: "USD",
    billing: "Monthly",
    renewalDate: "2026-03-20T10:00:00.000Z",
    color: "#f5c542",
  },
  {
    id: "github-pro",
    icon: icons.github,
    name: "GitHub Pro",
    plan: "Developer",
    category: "Developer Tools",
    paymentMethod: "Mastercard ending in 2408",
    status: "active",
    startDate: "2024-11-24T10:00:00.000Z",
    price: 9.99,
    currency: "USD",
    billing: "Monthly",
    renewalDate: "2026-03-24T10:00:00.000Z",
    color: "#e8def8",
  },
  {
    id: "claude-pro",
    icon: icons.claude,
    name: "Claude Pro",
    plan: "Pro Plan",
    category: "AI Tools",
    paymentMethod: "Amex ending in 1010",
    status: "paused",
    startDate: "2025-06-27T10:00:00.000Z",
    price: 20.0,
    currency: "USD",
    billing: "Monthly",
    renewalDate: "2026-03-27T10:00:00.000Z",
    color: "#b8d4e3",
  },
  {
    id: "canva-pro",
    icon: icons.canva,
    name: "Canva Pro",
    plan: "Yearly Access",
    category: "Design",
    paymentMethod: "Visa ending in 7784",
    status: "cancelled",
    startDate: "2024-04-02T10:00:00.000Z",
    price: 119.99,
    currency: "USD",
    billing: "Yearly",
    renewalDate: "2026-04-02T10:00:00.000Z",
    color: "#b8e8d0",
  },
];



// ------------- for the single provider navbar profile -------------------------------

const MENU_ITEMS = [
  {
    key: "services",
    label: "Services & Pricing",
    route: "/singleprovider-dashboard/profile/services",
    Icon: Briefcase,
    iconColor: "#2563EB",
  },
  {
    key: "help",
    label: "Help & support",
    route: "/singleprovider-dashboard/profile/Help&Support",
    Icon: HelpCircle,
    iconColor: "#3B82F6",
  },
  {
    key: "privacy",
    label: "Privacy & Security",
    route: "/singleprovider-dashboard/profile/privacy&security",
    Icon: ShieldCheck,
    iconColor: "#10B981",
  },
  {
    key: "language",
    label: "Language",
    route: "/singleprovider-dashboard/profile/Language",
    Icon: Globe,
    iconColor: "#06B6D4",
  },
];
// ── Booking Data ───────────────────────────────────────────────────────────
export const BOOKINGS = [
  {
    id: "1",
    name: "Sarah Jenkins",
    service: "Express Wash",
    distance: "3.2 miles away",
    status: "Pending Request",
    statusColor: "#3b82f6",
    time: "2m ago",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    avatarBg: "#e0f2fe",
  },
  {
    id: "2",
    name: "Michael Chen",
    service: "Deluxe Ironing",
    distance: "1.5 miles away",
    status: "Accepted",
    statusColor: "#22c55e",
    time: "15m ago",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    avatarBg: "#dbeafe",
  },
  {
    id: "3",
    name: "Jessica Williams",
    service: "Dry Cleaning",
    distance: "0.8 miles away",
    status: "New Order",
    statusColor: "#3b82f6",
    time: "1h ago",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    avatarBg: "#fef3c7",
  },
];

// ── feed Data ───────────────────────────────────────────────────────────

export const ALL_POSTS: Post[] = [
  {
    id: "p1",
    type: "single",
    timeAgo: "2 hours ago",
    location: "Douala",
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&q=80",
    caption: "Freshly pressed luxury linen shirts ready for delivery. Our precision steam pressing ensures no creases and perfect collars.",
    tags: ["#ProfessionalLaundry", "#LuxuryCare", "#DoualaCleaners"],
    likes: 1200,
    comments: 14,
    cta: "Book Now",
  },
  {
    id: "p2",
    type: "double",
    timeAgo: "1 day ago",
    location: "Bonaberi",
    images: [
      "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?w=300&q=80",
      "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=300&q=80",
    ],
    caption: "Before & After — See the difference our Premium Package makes. Every fiber restored to perfection.",
    tags: ["#BeforeAndAfter", "#PremiumLaundry", "#WashmanQuality"],
    likes: 874,
    comments: 31,
    cta: null,
  },
  {
    id: "p3",
    type: "video",
    timeAgo: "3 days ago",
    location: "Douala",
    thumbnail: "https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?w=600&q=80",
    caption: "Watch how we handle delicate silk garments — zero damage, maximum care. Trusted by 500+ clients.",
    tags: ["#SilkCare", "#ExpertLaundry", "#BehindTheScenes"],
    likes: 2300,
    comments: 58,
    cta: "Learn More",
    duration: "0:45",
  },
  {
    id: "p4",
    type: "single",
    timeAgo: "5 days ago",
    location: "Akwa",
    image: "https://images.unsplash.com/photo-1567113463300-102a7eb3cb26?w=600&q=80",
    caption: "Weekend special — drop off 10 items, get 2 free! Limited slots available. Book your pickup today.",
    tags: ["#WeekendDeal", "#LaundryOffer", "#WashmanPromo"],
    likes: 432,
    comments: 9,
    cta: "Book Now",
  },
  {
    id: "p5",
    type: "double",
    timeAgo: "1 week ago",
    location: "Makepe",
    images: [
      "https://images.unsplash.com/photo-1517677129300-07b130802f46?w=300&q=80",
      "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=300&q=80",
    ],
    caption: "Our team at work — dedicated professionals ensuring your clothes are treated like royalty.",
    tags: ["#OurTeam", "#ProLaundry", "#Washman"],
    likes: 610,
    comments: 22,
    cta: null,
  },
  {
    id: "p6",
    type: "video",
    timeAgo: "2 weeks ago",
    location: "Douala",
    thumbnail: "https://images.unsplash.com/photo-1585421514738-01798e348b17?w=600&q=80",
    caption: "Full dry-cleaning process for a wedding suit. Trusted by grooms across Douala.",
    tags: ["#DryCleaning", "#WeddingSuit", "#Washman"],
    likes: 1890,
    comments: 47,
    cta: "Book Now",
    duration: "1:12",
  },
];
