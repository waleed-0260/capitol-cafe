export const restaurant = {
  name: "Capitol Cafe",
  cuisine: "Malaysian (kopitiam / coffee shop)",
  rating: 4.2,
  reviewCount: "2,050",
  pricePerPerson: "RM 20–40",
  address:
    "46, Jln Sultan Ismail, Bukit Bintang, 50250 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur, Malaysia",
  phone: "+60 3-2110 5591",
  hours: "Closes 4 pm today · Opens 7 am Wed (hours vary by day)",
  amenities: ["Outdoor seating", "Vegan options", "Wi-Fi"],
  popularItems: [
    "Hainanese Chicken Chop",
    "Cendol",
    "Half Boiled",
    "Capitol Nasi Lemak",
    "Teh Tarik",
    "Char Kway Teow",
    "Toast",
    "Roti Bun Stim",
  ],
  menuLink: "https://capitolcafe.com.my/menu",
  website: "https://capitolcafe.com.my/",
};

export const weeklyHours = [
  { day: "Monday", hours: "7:00 am – 4:00 pm" },
  { day: "Tuesday", hours: "7:00 am – 4:00 pm" },
  { day: "Wednesday", hours: "7:00 am – 4:00 pm" },
  { day: "Thursday", hours: "7:00 am – 4:00 pm" },
  { day: "Friday", hours: "7:00 am – 4:00 pm" },
  { day: "Saturday", hours: "7:00 am – 4:00 pm" },
  { day: "Sunday", hours: "7:00 am – 4:00 pm" },
];

export function getTodayHoursLine(): string {
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const today = days[new Date().getDay()];
  const entry = weeklyHours.find((w) => w.day === today);
  return entry ? `Today · ${entry.hours}` : restaurant.hours;
}
