/* ============================================================
   LISTINGS DATA — single source of truth for listings.html and
   listing.html (the detail-page template, opened as /listing/?id=...).
   Pulled from each property's own Royal LePage listing page.
   To add a new listing: copy a block below, give it a unique id,
   fill in the fields, and add photo numbers that exist on the CDN.
   ============================================================ */

function rlpPhotos(path, nums) {
  return nums.map(n => `https://rlp.jumplisting.com/photos/${path}_${n}_lg.jpg`);
}

const LISTINGS = [
  {
    id: 'eberly-wood',
    status: 'lease',
    tag: 'New · For Lease',
    street: '14 Eberly Wood',
    city: 'Caledon',
    fullAddress: '14 Eberly Wood, Caledon, ON L7C 4H8',
    price: '$3,999/mo',
    type: 'Detached House',
    beds: 4, baths: 4, sqft: '2,500–3,000', parking: 6, lot: null, built: '~5 years old',
    mls: 'W14208428',
    description: "A neat and clean full house in Caledon, built about five years ago with a brick-and-stone exterior. The main floor is finished in hardwood with pot lights throughout, and the upstairs laundry adds everyday convenience. Four bedrooms and four bathrooms (3.5 full baths upstairs plus a main-floor powder room) give a growing family room to spread out, while the large basement is ready for a home theatre, gym or playroom. Stainless steel appliances, central air and forced-air gas heat round out the home, and the fully fenced yard backs onto a quiet street with an attached double garage and room for six vehicles total.",
    features: [
      'Hardwood flooring on the main level', 'Upstairs laundry room', 'Pot lights throughout',
      'Fully fenced backyard', 'Large finished basement', 'Stainless steel appliances',
      'Central air conditioning', 'Attached double car garage', '6 total parking spaces'
    ],
    availability: 'Available January 1, 2027',
    petsNote: 'Please ask about the landlord’s pet policy when booking a showing.',
    utilitiesNote: 'Utilities are the tenant’s responsibility in addition to rent.',
    photos: rlpPhotos('29/65/23/15/29652315', [0,1,2,3,4,5,6,7,8]),
    externalUrl: 'https://www.royallepage.ca/en/property/ontario/caledon/14-eberly-wood/29652315/mlsw14208428/'
  },
  {
    id: 'adventura-road',
    status: 'lease',
    tag: 'New · For Lease',
    street: '133 Adventura Road',
    city: 'Brampton',
    fullAddress: '133 Adventura Road, Brampton, ON L7A 0B7',
    price: '$1,599/mo',
    type: 'Townhouse (Legal Basement Unit)',
    beds: 2, baths: 1, sqft: '2,500–3,000 (whole home)', parking: 1, lot: null, built: null,
    mls: 'W14208492',
    description: "A legal second-dwelling basement unit in Brampton's Mount Pleasant neighbourhood — neat, clean and carpet-free with laminate flooring throughout. The two bedrooms and full bathroom are complemented by private, in-suite laundry and a separate entrance, so you'll never share space with the upstairs household. One parking spot is included, and the unit comes with its own stove, fridge, and washer/dryer.",
    features: [
      'Separate private entrance', 'In-suite laundry', 'Laminate flooring, carpet-free',
      'Includes stove, fridge, washer & dryer', 'Central air conditioning', '1 parking space included'
    ],
    availability: 'Contact for availability',
    petsNote: 'Please ask about the landlord’s pet policy when booking a showing.',
    utilitiesNote: 'Tenant contributes 30% of utilities in addition to rent.',
    photos: rlpPhotos('29/65/22/47/29652247', [0,1,2,3,4,5,6,7,8]),
    externalUrl: 'https://www.royallepage.ca/en/property/ontario/brampton/133-adventura-road/29652247/mlsw14208492/'
  },
  {
    id: 'mill-street',
    status: 'lease',
    tag: 'For Lease',
    street: '204 - 26 Mill Street',
    city: 'Halton Hills',
    fullAddress: '204 - 26 Mill Street, Halton Hills, ON L7G 2H7',
    price: '$2,499/mo',
    type: 'Apartment (Boutique Low-Rise)',
    beds: 1, baths: 1, sqft: '600–699', parking: 1, lot: null, built: 'Brand new, never lived in',
    mls: 'W14145678',
    description: "Brand new, never-lived-in boutique low-rise living in historic downtown Georgetown. Nine-foot ceilings, pot lights and hardwood floors run throughout a bright 1 bedroom plus den layout, with premium quartz countertops, stainless steel appliances and in-suite laundry. Step out onto your private balcony, or downstairs to the building's fitness centre, party room and outdoor terrace with BBQs. You're walking distance to cafes, boutique shops, parks, trails, Georgetown Hospital and the GO Station.",
    features: [
      '9-foot ceilings with pot lights', 'Hardwood floors throughout', 'Quartz countertops',
      'Stainless steel appliances', 'In-suite laundry', 'Private balcony',
      'Building fitness centre & party room', 'Outdoor terrace with BBQs', '1 underground parking space'
    ],
    availability: 'Contact for availability',
    petsNote: 'Pets are not permitted in this building.',
    utilitiesNote: 'Ask about which utilities are included with this unit.',
    photos: rlpPhotos('29/54/85/30/29548530', [0,1,2,3,4,5,6,7,8]),
    externalUrl: 'https://www.royallepage.ca/en/property/ontario/halton-hills/204-26-mill-street/29548530/mlsw14145678/'
  },
  {
    id: 'rosebank-drive',
    status: 'sale',
    tag: 'For Sale',
    street: '908 - 29 Rosebank Drive',
    city: 'Toronto',
    fullAddress: '908 - 29 Rosebank Drive, Toronto, ON M1B 5Y7',
    price: '$749,000',
    type: 'Condo Townhouse',
    beds: '3+1', baths: 4, sqft: '1,800–1,999', parking: 1, lot: null, built: null,
    mls: 'E13785432',
    description: "A spacious condo townhouse in Toronto's Malvern neighbourhood, steps from transit and minutes from Centennial College. The top floor holds a generous primary bedroom with its own modern ensuite, while an extra-large family room with backyard access makes for easy everyday living. The kitchen has been fully renovated, and the finished basement adds a fourth bedroom — ideal for guests, a home office, or rental income. Gated front and back yards provide privacy, with direct access to a playground from the yard.",
    features: [
      'Fully renovated kitchen', 'Extra-large family room with yard access', 'Finished basement with 4th bedroom',
      'Primary bedroom with modern ensuite', 'Gated front & back yards', 'Building party room & recreation centre',
      'On-site security guard', '1 underground parking space'
    ],
    condoFees: '$381/month',
    petsNote: 'Pets allowed with restrictions — ask for details.',
    photos: rlpPhotos('29/21/71/51/29217151', [0,1,2,3,4,5,6,7,8]),
    externalUrl: 'https://www.royallepage.ca/en/property/ontario/toronto/908-29-rosebank-drive/29217151/mlse13785432/'
  },
  {
    id: 'malpass-street',
    status: 'sale',
    tag: 'For Sale',
    street: '18 Malpass Street',
    city: 'Brampton',
    fullAddress: '18 Malpass Street, Brampton, ON L7A 4P8',
    price: '$1,549,000',
    type: 'Detached House (Custom-Built)',
    beds: 5, baths: 5, sqft: '3,000–3,500', parking: 6, lot: '35.1m x 63.1m', built: null,
    mls: 'W13766756',
    description: "A custom-built brick-and-stone home in Brampton's Mount Pleasant community, with 10-foot ceilings on the main floor and separate living, dining, family and library spaces for a household that entertains often. Each of the five bedrooms has its own walk-in closet and ensuite bathroom, and the full basement leaves room to grow. Stainless steel built-in appliances, hardwood and ceramic flooring, and a fireplace round out the main living spaces, while the large private backyard and six-car parking (with attached garage) make this a true move-up home.",
    features: [
      '10-foot ceilings on the main floor', 'Walk-in closet & ensuite in every bedroom', 'Separate living, dining, family & library rooms',
      'Stainless steel built-in appliances', 'Fireplace', 'Full basement', 'Large private backyard',
      'Attached garage, 6 total parking spaces'
    ],
    photos: rlpPhotos('29/17/14/66/29171466', [0,1,2,3,4,5,6,7,8]),
    externalUrl: 'https://www.royallepage.ca/en/property/ontario/brampton/18-malpass-street/29171466/mlsw13766756/'
  },
  {
    id: 'burnhamthorpe-road',
    status: 'sale',
    tag: 'For Sale',
    street: '2483 Burnhamthorpe Road',
    city: 'Oakville',
    fullAddress: '2483 Burnhamthorpe Road, Oakville, ON L6M 4H1',
    price: 'Contact for price',
    type: 'Detached House & Equestrian Facility',
    beds: 3, baths: 3, sqft: '2,000–2,500 (main residence)', parking: 14, lot: '450.8 x 651.3 ft (~6.67 acres)', built: null,
    mls: 'W13594854',
    description: "A luxurious show-stopper on nearly 6.7 acres in Oakville, extensively renovated throughout. The 2,040 sq ft main residence has a finished basement with its own separate entrance, and the grounds include two heated indoor arenas (3,000 sq ft and 2,000 sq ft) with viewing areas, a professionally built outdoor sand ring with stadium lighting (completed 2020), 20 stalls and an in-ground pool with a turf area. Zoning permits a wide range of uses, including daycare, bed-and-breakfast, lodging, kennel or equestrian operation — a rare multi-purpose property.",
    features: [
      'Two heated indoor arenas (3,000 & 2,000 sq ft)', 'Outdoor sand ring with stadium lighting', '20 stalls',
      'In-ground pool with turf area', 'Finished basement with separate entrance', '~6.67 acre lot',
      'Zoned for daycare, B&B, lodging, kennel or equestrian use', '14 parking spaces, detached garage'
    ],
    photos: rlpPhotos('28/77/96/43/28779643', [50,51,52,53,54,55,56,57,58]),
    externalUrl: 'https://www.royallepage.ca/en/property/ontario/oakville/2483-burnhamthorpe-road/28779643/mlsw13594854/'
  }
];

if (typeof module !== 'undefined') module.exports = LISTINGS;
