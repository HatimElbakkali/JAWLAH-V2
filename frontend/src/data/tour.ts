export interface Activity {
  id: number;
  title: string;
  dot: string
}

export const tourActivities: Activity[] = [
  { id: 1, title: "Camel Riding", dot:"·" },
  { id: 2, title: "Quad Biking", dot:"·" },
  { id: 3, title: "Sandboarding", dot:"·" },
  { id: 4, title: "4x4 Desert Safari", dot:""},
];

export interface TickerFeature {
  id: number;
  text: string;
}

export const tickerFeatures: TickerFeature[] = [
  { id: 1, text: "Easy & Fast Booking" },
  { id: 2, text: "Comfort & Safety" },
  { id: 3, text: "Local Expert Guides" },
  { id: 4, text: "Authentic Locations" },
  { id: 5, text: "Flexible Ride Duration" },
  { id: 6, text: "Best Price Guarantee" },
];

export const duplicatedTickerFeatures = [
  ...tickerFeatures,
  ...tickerFeatures,
];