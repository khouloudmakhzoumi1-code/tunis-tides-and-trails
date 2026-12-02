import heroKayak from "@/assets/hero-kayak.jpg";
import campingPines from "@/assets/camping-pines.jpg";
import diving from "@/assets/diving.jpg";
import sailing from "@/assets/sailing.jpg";
import paddle from "@/assets/paddle.jpg";

export type Category = "nautical" | "camping";

export interface Activity {
  id: string;
  name: string;
  category: Category;
  type: string;
  location: string;
  lat: number;
  lng: number;
  /** Indicative price per person in TND — placeholder, not confirmed. */
  price: number;
  durationHours: number;
  durationLabel: string;
  image: string;
  gallery: string[];
  summary: string;
  description: string;
  hours: string;
  requirements: string[];
  equipment: string[];
  accommodation?: string;
  facilities?: string[];
}

export const LOCATIONS = [
  "La Marsa",
  "Gammarth",
  "Sidi Bou Said",
  "Carthage",
  "La Goulette",
  "Lac de Tunis",
] as const;

export const NAUTICAL_TYPES = ["Kayaking", "Paddleboarding", "Jet skiing", "Diving", "Snorkeling", "Sailing", "Windsurfing"];
export const ACCOMMODATION_TYPES = ["Tent", "Glamping", "Bivouac", "Eco-lodge"];
export const FACILITIES = ["Showers", "Toilets", "Electricity", "Equipment rental", "Fire pit", "Parking"];

export const IMAGES = { heroKayak, campingPines, diving, sailing, paddle };

const nauticalPractical = {
  requirements: ["Minimum age 12 (accompanied by an adult under 16)", "Basic swimming ability", "Sun protection recommended"],
  equipment: ["Life jacket provided", "Main equipment provided", "Bring swimwear, towel and water"],
};

export const ACTIVITIES: Activity[] = [
  {
    id: "sidi-bou-said-sea-kayak",
    name: "Sea Kayak Tour under Sidi Bou Said",
    category: "nautical",
    type: "Kayaking",
    location: "Sidi Bou Said",
    lat: 36.8705, lng: 10.3505,
    price: 70, durationHours: 2, durationLabel: "2 hours",
    image: heroKayak, gallery: [heroKayak, paddle, sailing],
    summary: "Paddle along the cliffs beneath the famous blue-and-white village.",
    description:
      "A guided sea kayak outing that follows the coastline below Sidi Bou Said, with a pause in a quiet cove for a swim. Suitable for beginners: a short briefing on paddling technique and safety is given before departure. Routes depend on sea conditions on the day.",
    hours: "Daily, 08:00 – 18:00 (May – October)",
    ...nauticalPractical,
  },
  {
    id: "la-marsa-sunrise-paddle",
    name: "Sunrise Paddleboarding at La Marsa",
    category: "nautical",
    type: "Paddleboarding",
    location: "La Marsa",
    lat: 36.8848, lng: 10.3305,
    price: 50, durationHours: 1.5, durationLabel: "1.5 hours",
    image: paddle, gallery: [paddle, heroKayak, sailing],
    summary: "Glide over calm morning water on La Marsa's long sandy beach.",
    description:
      "Start the day on a stand-up paddleboard while the sea is at its calmest. An instructor helps first-timers find their balance close to shore before a gentle paddle along the beach.",
    hours: "Daily at sunrise, 06:00 – 09:00",
    ...nauticalPractical,
  },
  {
    id: "gammarth-jet-ski",
    name: "Jet Ski Ride off Gammarth",
    category: "nautical",
    type: "Jet skiing",
    location: "Gammarth",
    lat: 36.9182, lng: 10.2875,
    price: 120, durationHours: 0.5, durationLabel: "30 minutes",
    image: sailing, gallery: [sailing, heroKayak, paddle],
    summary: "A short, high-energy ride along Gammarth's coastline.",
    description:
      "Ride a jet ski in a marked zone off the Gammarth beaches, accompanied by an instructor. Passengers can ride as a duo. Conditions and rules are set by the operator and local authorities.",
    hours: "Daily, 10:00 – 19:00 (June – September)",
    requirements: ["Driver aged 18+", "Passengers aged 8+", "Valid ID required"],
    equipment: ["Life jacket provided", "Safety briefing included"],
  },
  {
    id: "carthage-discovery-dive",
    name: "Discovery Dive near Carthage",
    category: "nautical",
    type: "Diving",
    location: "Carthage",
    lat: 36.8528, lng: 10.3333,
    price: 150, durationHours: 3, durationLabel: "3 hours",
    image: diving, gallery: [diving, sailing, heroKayak],
    summary: "A first scuba experience with an instructor along a rocky shore.",
    description:
      "An introduction to scuba diving for beginners: theory session, practice in shallow water, then a short guided dive to a few metres. No certification needed. A medical questionnaire is required before diving.",
    hours: "Tue – Sun, 09:00 and 14:00 sessions",
    requirements: ["Minimum age 12", "Comfortable in water", "Medical questionnaire"],
    equipment: ["Full scuba kit provided", "Wetsuit provided"],
  },
  {
    id: "carthage-snorkeling",
    name: "Snorkeling around the Punic Ports",
    category: "nautical",
    type: "Snorkeling",
    location: "Carthage",
    lat: 36.8455, lng: 10.3245,
    price: 45, durationHours: 2, durationLabel: "2 hours",
    image: diving, gallery: [diving, paddle, heroKayak],
    summary: "Explore the shallows near Carthage's ancient harbours.",
    description:
      "A relaxed guided snorkeling session in clear shallow water, with stories about the history of Carthage's ancient ports. Great for families.",
    hours: "Daily, 09:00 – 17:00 (June – September)",
    requirements: ["Minimum age 8", "Basic swimming ability"],
    equipment: ["Mask, snorkel and fins provided", "Bring swimwear and towel"],
  },
  {
    id: "gulf-of-tunis-sailing",
    name: "Half-Day Sailing in the Gulf of Tunis",
    category: "nautical",
    type: "Sailing",
    location: "La Goulette",
    lat: 36.8180, lng: 10.3050,
    price: 180, durationHours: 4, durationLabel: "4 hours",
    image: sailing, gallery: [sailing, heroKayak, diving],
    summary: "Sail from La Goulette with views of Carthage and Sidi Bou Said.",
    description:
      "Join a skipper on a sailing boat leaving from La Goulette. Help with the sails or just enjoy the view, with a swim stop if the weather allows. Small groups only.",
    hours: "Daily, 09:00 or 14:00 departures",
    requirements: ["All ages with an adult", "Non-slip shoes recommended"],
    equipment: ["Life jackets provided", "Bring a hat, sunscreen and water"],
  },
  {
    id: "lac-de-tunis-windsurf",
    name: "Windsurfing Lesson at Lac de Tunis",
    category: "nautical",
    type: "Windsurfing",
    location: "Lac de Tunis",
    lat: 36.8380, lng: 10.2350,
    price: 90, durationHours: 2, durationLabel: "2 hours",
    image: paddle, gallery: [paddle, sailing, heroKayak],
    summary: "Learn the basics on the flat, sheltered waters of the lake.",
    description:
      "The lake's calm water and steady breeze make it a good place for a first windsurfing lesson. The instructor covers balance, sail handling and turning.",
    hours: "Daily, 10:00 – 18:00",
    ...nauticalPractical,
  },
  {
    id: "gammarth-pine-camp",
    name: "Gammarth Forest Pine Camp",
    category: "camping",
    type: "Camping",
    location: "Gammarth",
    lat: 36.9105, lng: 10.2780,
    price: 40, durationHours: 24, durationLabel: "1 night",
    image: campingPines, gallery: [campingPines, heroKayak, paddle],
    summary: "Pitch a tent under pine trees, minutes from the beach.",
    description:
      "A shaded camping area in the Gammarth forest, close to the sea. Tents can be rented on site or you can bring your own. A quiet base for nature walks and evening campfires in designated areas.",
    hours: "Check-in from 15:00, check-out by 11:00",
    requirements: ["Respect quiet hours after 23:00", "Fires only in fire pits"],
    equipment: ["Tents and sleeping mats available to rent", "Bring a torch and warm layer"],
    accommodation: "Tent",
    facilities: ["Toilets", "Showers", "Fire pit", "Parking", "Equipment rental"],
  },
  {
    id: "marsa-beach-glamping",
    name: "Seaside Glamping at La Marsa",
    category: "camping",
    type: "Glamping",
    location: "La Marsa",
    lat: 36.8930, lng: 10.3220,
    price: 160, durationHours: 24, durationLabel: "1 night",
    image: campingPines, gallery: [campingPines, paddle, sailing],
    summary: "Furnished bell tents with real beds steps from the sand.",
    description:
      "Comfortable furnished tents with beds, lighting and a private terrace. Breakfast may be offered depending on the host. Ideal for a first outdoor night without the hassle.",
    hours: "Check-in from 14:00, check-out by 12:00",
    requirements: ["Booking in advance recommended"],
    equipment: ["Bedding provided", "Bring personal toiletries"],
    accommodation: "Glamping",
    facilities: ["Showers", "Toilets", "Electricity", "Parking"],
  },
  {
    id: "carthage-hills-bivouac",
    name: "Carthage Hills Starlight Bivouac",
    category: "camping",
    type: "Bivouac",
    location: "Carthage",
    lat: 36.8600, lng: 10.3180,
    price: 60, durationHours: 14, durationLabel: "Overnight",
    image: campingPines, gallery: [campingPines, diving, heroKayak],
    summary: "A guided overnight under the stars with views over the bay.",
    description:
      "An evening hike to a viewpoint above Carthage, dinner around the fire, and a night in sleeping bags under the stars. A guide accompanies the group throughout.",
    hours: "Departure 17:00, return 08:00 next day",
    requirements: ["Moderate fitness for a 1-hour walk", "Minimum age 10"],
    equipment: ["Sleeping bag and mat provided", "Bring walking shoes and a warm jacket"],
    accommodation: "Bivouac",
    facilities: ["Fire pit", "Equipment rental"],
  },
  {
    id: "sidi-bou-said-eco-lodge",
    name: "Sidi Bou Said Garden Eco-Lodge",
    category: "camping",
    type: "Eco-lodge",
    location: "Sidi Bou Said",
    lat: 36.8740, lng: 10.3420,
    price: 130, durationHours: 24, durationLabel: "1 night",
    image: campingPines, gallery: [campingPines, heroKayak, sailing],
    summary: "Simple wooden cabins in a green garden near the village.",
    description:
      "Low-impact cabins set in a garden of bougainvillea and olive trees, with shared outdoor kitchen and terraces. A peaceful alternative to hotels.",
    hours: "Check-in from 14:00, check-out by 11:00",
    requirements: ["No open fires"],
    equipment: ["Bedding provided", "Shared kitchen"],
    accommodation: "Eco-lodge",
    facilities: ["Showers", "Toilets", "Electricity"],
  },
  {
    id: "lac-nature-day-camp",
    name: "Lake Shore Nature Day Camp",
    category: "camping",
    type: "Nature experience",
    location: "Lac de Tunis",
    lat: 36.8300, lng: 10.2500,
    price: 35, durationHours: 6, durationLabel: "6 hours",
    image: campingPines, gallery: [campingPines, paddle, diving],
    summary: "Birdwatching, picnics and outdoor games by the lake.",
    description:
      "A day outdoors by Lac de Tunis, where flamingos and other birds can often be seen. Includes a guided nature walk and a picnic area with shade.",
    hours: "Weekends, 09:00 – 15:00",
    requirements: ["Suitable for all ages"],
    equipment: ["Binoculars available", "Bring water and a hat"],
    accommodation: "Tent",
    facilities: ["Toilets", "Parking"],
  },
];

export const getActivity = (id: string) => ACTIVITIES.find((a) => a.id === id);

export const BUDGETS = [
  { value: "low", label: "Under 60 TND", min: 0, max: 59 },
  { value: "mid", label: "60 – 130 TND", min: 60, max: 130 },
  { value: "high", label: "Over 130 TND", min: 131, max: Infinity },
] as const;

export function inBudget(price: number, budget: string | undefined) {
  const b = BUDGETS.find((x) => x.value === budget);
  return !b || (price >= b.min && price <= b.max);
}
