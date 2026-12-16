// Destination photos: Unsplash, under the Unsplash License (see CREDITS.md).
// Files live in public/photos as <slug>-640.webp and <slug>-1280.webp.

export interface PhotoInfo {
  /** Unsplash photo id */
  id: string;
  photographer: string;
  alt: string;
  /** Size of the 1280 px copy, for the intrinsic aspect ratio */
  width: number;
  height: number;
}

export const photos: Record<string, PhotoInfo> = {
  kyoto: { id: 'CGe2xCWbLnI', photographer: 'MINGHAO HE', alt: 'Kiyomizu-dera’s three-storey pagoda above the Kyoto basin and hills', width: 1280, height: 720 },
  santorini: { id: 'MdTtpxGlrz8', photographer: 'Dan', alt: 'Blue church domes of Oia over the Santorini caldera', width: 1280, height: 960 },
  bali: { id: '-2WlTWZLnRc', photographer: 'Niklas Weiss', alt: 'Tegallalang rice terraces and palms north of Ubud', width: 1280, height: 853 },
  'lago-di-braies': { id: 'JEBqFu2AOOA', photographer: 'Samuele Errico Piccarini', alt: 'Lago di Braies boathouse and rowboats with Dolomite peaks reflected', width: 1280, height: 901 },
  zermatt: { id: 'qnPEmE8M1c4', photographer: 'Luke Tanis', alt: 'The Matterhorn mirrored in a still alpine lake above Zermatt', width: 1280, height: 853 },
  tulum: { id: 'GS9O2wOz0DA', photographer: 'Austin Kindred', alt: 'Mayan ruins of Tulum on the clifftop above the turquoise Caribbean', width: 1280, height: 853 },
  porto: { id: '1at9oH2BOxM', photographer: 'Julio SJ', alt: 'Porto’s Ribeira skyline across the Douro under a clear sky', width: 1280, height: 853 },
  istanbul: { id: '1o-GiUs-6x4', photographer: 'Osman Özavcı', alt: 'Ortaköy Mosque and the Bosphorus Bridge at dawn', width: 1280, height: 960 },
  marrakech: { id: 'CFKksjYRSQ8', photographer: 'Paul Macallan', alt: 'Koutoubia minaret above Marrakech with the snow-capped Atlas behind', width: 1280, height: 851 },
  'hoi-an': { id: 'TguuCt67ark', photographer: 'Phú Nguyễn Đạt', alt: 'Japanese Covered Bridge and yellow ochre houses of Hội An ancient town', width: 1280, height: 934 },
  prague: { id: '6En4WYsNYXM', photographer: 'William Zhang', alt: 'Charles Bridge, the Vltava and Prague Castle at golden hour', width: 1280, height: 853 },
  cartagena: { id: 'oY-wv4XitLY', photographer: 'Carlos Sarmiento', alt: 'Yellow Clock Tower gate and plaza of Cartagena’s walled city', width: 1280, height: 960 },
  'amalfi-coast': { id: 'dqQPL0hMGOE', photographer: 'Sander Crombach', alt: 'Positano’s hillside houses and the Amalfi coastline', width: 1280, height: 788 },
  dubrovnik: { id: 'M0uDTaOUZmw', photographer: 'Ivan Ivankovic', alt: 'Dubrovnik’s walled old town and harbour on the Adriatic', width: 1280, height: 720 },
  'cape-town': { id: 'NUDN48Obnfg', photographer: 'Shaun Meintjes', alt: 'Table Mountain across the bay from the dunes and beach at Milnerton', width: 1280, height: 853 },
  'ha-long-bay': { id: 'p3zbb3Efczw', photographer: 'Lewis J Goetz', alt: 'Limestone karst islands over calm green water in Hạ Long Bay', width: 1280, height: 853 },
  'big-sur': { id: 'ejIIuNOR1ro', photographer: 'Dan Hadar', alt: 'Bixby Creek Bridge and the Big Sur coast on Highway 1', width: 1280, height: 720 },
  zanzibar: { id: 'e6dRLBx6Kg8', photographer: 'Humphrey M', alt: 'Aerial of a white-sand Zanzibar beach, palms, pier and turquoise water', width: 1280, height: 959 },
  banff: { id: 'Tr-faG4v38w', photographer: 'M B', alt: 'Moraine Lake and the Valley of the Ten Peaks, Banff National Park', width: 1280, height: 640 },
  'torres-del-paine': { id: '2djuNopVV8g', photographer: 'Adam Young', alt: 'The Cuernos del Paine above a turquoise lake, Torres del Paine', width: 1280, height: 853 },
  hallstatt: { id: 'UJEOLuvPPHM', photographer: 'Leonhard Niederwimmer', alt: 'Hallstatt village and church on the Hallstätter See', width: 1280, height: 853 },
  lofoten: { id: 'kA1hQl26Xbo', photographer: 'André Mašek', alt: 'Red fishing cabins of Hamnøy below granite peaks, Lofoten', width: 1280, height: 853 },
  plitvice: { id: 'a4wXBFSeOdU', photographer: 'Martin Buchbauer', alt: 'Waterfalls pouring into an emerald lake, Plitvice Lakes National Park', width: 1280, height: 785 },
  queenstown: { id: 'W47UMydgshw', photographer: 'Michael Amadeus', alt: 'Queenstown and Lake Wakatipu from the Bob’s Peak lookout', width: 1280, height: 855 },
};

export function unsplashUrl(id: string): string {
  return `https://unsplash.com/photos/${id}`;
}
