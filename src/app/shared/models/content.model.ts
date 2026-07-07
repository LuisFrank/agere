export interface NavLink {
  label: string;
  sectionId: string;
}

export interface SocialLink {
  label: string;
  url: string;
  icon: 'instagram' | 'spotify' | 'youtube' | 'tiktok' | 'facebook' | 'mail';
}

export interface Release {
  title: string;
  year: number;
  kind: 'Álbum' | 'EP' | 'Single';
  description: string;
  listenUrl: string;
  texture: 'stone' | 'bark' | 'moss';
  cover?: string;
  comingSoon?: boolean;
}

export interface TourDate {
  date: string;
  city: string;
  venue: string;
  status: 'available' | 'soldout' | 'soon';
  ticketUrl: string;
}

export interface BookingDoc {
  label: string;
  description: string;
  url: string;
}

export interface GalleryItem {
  caption: string;
  image: string;
}

export interface BandMember {
  name: string;
  nickname: string;
  role: string;
}

export interface BandInfo {
  name: string;
  tagline: string;
  founded: number;
  origin: string;
  bio: string[];
  members: BandMember[];
  genres: string[];
}
