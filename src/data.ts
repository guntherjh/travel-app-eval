export interface Destination {
  id: string;
  city: string;
  country: string;
  pricePerNightFrom: number;
}

export interface Flight {
  id: string;
  from: string;
  to: string;
  airline: string;
  departure: string;
  arrival: string;
  stops: number;
  price: number;
}

export interface Hotel {
  id: string;
  name: string;
  city: string;
  rating: number;
  pricePerNight: number;
  amenities: string[];
  rooms: Array<{ id: string; name: string; sleeps: number; price: number }>;
}

export interface Trip {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  status: "upcoming" | "past";
  items: string[];
}

export const DESTINATIONS: Destination[] = [
  { id: "lis", city: "Lisbon", country: "Portugal", pricePerNightFrom: 89 },
  { id: "kyo", city: "Kyoto", country: "Japan", pricePerNightFrom: 132 },
  { id: "cpt", city: "Cape Town", country: "South Africa", pricePerNightFrom: 74 },
  { id: "mex", city: "Mexico City", country: "Mexico", pricePerNightFrom: 65 },
  { id: "rey", city: "Reykjavik", country: "Iceland", pricePerNightFrom: 158 },
  { id: "han", city: "Hanoi", country: "Vietnam", pricePerNightFrom: 42 },
];

export const FLIGHTS: Flight[] = [
  {
    id: "WF101",
    from: "JFK",
    to: "LIS",
    airline: "Atlantic Blue",
    departure: "08:30",
    arrival: "20:15",
    stops: 0,
    price: 512,
  },
  {
    id: "WF204",
    from: "JFK",
    to: "LIS",
    airline: "EuroWings Express",
    departure: "11:05",
    arrival: "01:40",
    stops: 1,
    price: 389,
  },
  {
    id: "WF317",
    from: "JFK",
    to: "LIS",
    airline: "Atlantic Blue",
    departure: "17:50",
    arrival: "07:25",
    stops: 0,
    price: 545,
  },
  {
    id: "WF422",
    from: "JFK",
    to: "LIS",
    airline: "SkyBridge",
    departure: "21:10",
    arrival: "13:05",
    stops: 2,
    price: 305,
  },
];

export const HOTELS: Hotel[] = [
  {
    id: "alfama-terrace",
    name: "Alfama Terrace Hotel",
    city: "Lisbon",
    rating: 4.6,
    pricePerNight: 148,
    amenities: ["Free wifi", "Rooftop pool", "Breakfast", "Airport shuttle"],
    rooms: [
      { id: "std", name: "Standard Double", sleeps: 2, price: 148 },
      { id: "dlx", name: "Deluxe River View", sleeps: 2, price: 214 },
      { id: "fam", name: "Family Suite", sleeps: 4, price: 289 },
    ],
  },
  {
    id: "baixa-central",
    name: "Baixa Central Rooms",
    city: "Lisbon",
    rating: 4.1,
    pricePerNight: 96,
    amenities: ["Free wifi", "Breakfast"],
    rooms: [
      { id: "sgl", name: "Single", sleeps: 1, price: 96 },
      { id: "dbl", name: "Double", sleeps: 2, price: 121 },
    ],
  },
  {
    id: "belem-marina",
    name: "Belém Marina Resort",
    city: "Lisbon",
    rating: 4.8,
    pricePerNight: 232,
    amenities: ["Spa", "Pool", "Gym", "Restaurant", "Free wifi"],
    rooms: [
      { id: "sea", name: "Seaside King", sleeps: 2, price: 232 },
      { id: "vil", name: "Marina Villa", sleeps: 6, price: 540 },
    ],
  },
];

export const TRIPS: Trip[] = [
  {
    id: "trip-1",
    name: "Lisbon long weekend",
    startDate: "2026-03-12",
    endDate: "2026-03-16",
    status: "upcoming",
    items: ["Flight WF101 · JFK → LIS", "Alfama Terrace Hotel · 4 nights"],
  },
  {
    id: "trip-2",
    name: "Kyoto in autumn",
    startDate: "2025-11-02",
    endDate: "2025-11-11",
    status: "past",
    items: ["Flight WF880 · JFK → KIX", "Kamo River Ryokan · 9 nights"],
  },
];
