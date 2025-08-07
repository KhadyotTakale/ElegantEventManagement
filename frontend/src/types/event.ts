export interface Event {
  id: string;
  title: string;
  description: string;
  bannerImage: string;
  date: string;
  time: string;
  location: string;
  websiteUrl?: string;
  category: string;
  tags: string[];
  averageRating: number;
  totalReviews: number;
  price?: string;
}

export interface Review {
  id: string;
  eventId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  helpful: number;
}

export interface RelatedEvent {
  id: string;
  title: string;
  image: string;
  price?: string;
  category: string;
}
