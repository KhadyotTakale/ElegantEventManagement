import { Event, Review } from "@/types/event";

export const sampleEvents: Event[] = [
  {
    id: "1",
    title: "Elegant Meetup",
    description:
      "Join us for an exclusive networking event where technology meets elegance. Connect with industry leaders, discover innovative solutions, and expand your professional network in a sophisticated environment. This meetup features keynote speakers from top tech companies, interactive workshops, and plenty of networking opportunities.",
    bannerImage:
      "https://plus.unsplash.com/premium_photo-1664474653221-8412b8dfca3e?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZXZlbnR8ZW58MHx8MHx8fDA%3D",
    date: "2025-08-10",
    time: "4:00 PM",
    location: "Pune, Maharashtra",
    websiteUrl: "https://elegantenterprises.com/meetup",
    category: "networking",
    tags: ["meetup", "networking", "technology"],
    averageRating: 4.8,
    totalReviews: 147,
    price: "Free",
  },
  {
    id: "tech-conference-2025",
    title: "Tech Innovation Conference",
    description:
      "A comprehensive conference covering the latest trends in technology, artificial intelligence, and digital transformation.",
    bannerImage:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8ZXZlbnR8ZW58MHx8MHx8fDA%3D",
    date: "2025-09-15",
    time: "10:00 AM",
    location: "Mumbai, Maharashtra",
    websiteUrl: "https://techinnovation.com",
    category: "conference",
    tags: ["technology", "AI", "innovation"],
    averageRating: 4.6,
    totalReviews: 89,
    price: "₹2,500",
  },
  {
    id: "design-workshop-2025",
    title: "UI/UX Design Workshop",
    description:
      "Learn the fundamentals of modern UI/UX design from industry experts.",
    bannerImage:
      "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGV2ZW50fGVufDB8fDB8fHww",
    date: "2025-08-25",
    time: "2:00 PM",
    location: "Bangalore, Karnataka",
    category: "workshop",
    tags: ["design", "UI/UX", "workshop"],
    averageRating: 4.9,
    totalReviews: 64,
    price: "₹1,500",
  },
];

export const sampleReviews: Review[] = [
  {
    id: "review-1",
    eventId: "elegant-meetup-2025",
    userName: "Sarah Johnson",
    rating: 5,
    comment:
      "Absolutely fantastic event! Great networking opportunities and excellent speakers. The venue was perfect and the organization was top-notch.",
    date: "2025-01-15",
    helpful: 23,
  },
  {
    id: "review-2",
    eventId: "elegant-meetup-2025",
    userName: "Rajesh Kumar",
    rating: 4,
    comment:
      "Very well organized event with insightful sessions. Could have been longer but overall a great experience.",
    date: "2025-01-10",
    helpful: 15,
  },
  {
    id: "review-3",
    eventId: "elegant-meetup-2025",
    userName: "Emily Chen",
    rating: 5,
    comment:
      "This meetup exceeded my expectations! Made valuable connections and learned so much. Looking forward to the next one.",
    date: "2025-01-08",
    helpful: 31,
  },
];
