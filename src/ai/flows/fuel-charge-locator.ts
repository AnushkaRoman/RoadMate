'use server';

/**
 * @fileOverview AI tool that helps locate nearby fuel stations and EV chargers with live availability and optimal routing.
 *
 * - findFuelAndCharge - A function that handles the location process.
 * - FindFuelAndChargeInput - The input type for the findFuelAndCharge function.
 * - FindFuelAndChargeOutput - The return type for the findFuelAndCharge function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// //////////////////////////////////////////////////////////////////////////////////
// Schemas
// //////////////////////////////////////////////////////////////////////////////////

export const FindFuelAndChargeInputSchema = z.object({
  vehicleType: z.enum(['2W', '4W', 'EV']).describe('The type of vehicle.'),
  currentLocation: z
    .string()
    .describe(
      "The user's current location, as a string (e.g., 'Alandi, Pune')."
    ),
  fuelType: z
    .string()
    .optional()
    .describe('The type of fuel required (e.g., Petrol, Diesel, CNG).'),
  chargeType: z
    .string()
    .optional()
    .describe(
      'The type of charge required (e.g., Level 1, Level 2, DC Fast Charging).'
    ),
  rangeNeeded: z.string().describe('The range needed in kilometers.'),
  serviceType: z.string().optional().describe('The type of service required (e.g. "mechanic", "towing service")'),
});
export type FindFuelAndChargeInput = z.infer<
  typeof FindFuelAndChargeInputSchema
>;

export const FindFuelAndChargeOutputSchema = z.object({
  locations: z
    .array(
      z.object({
        name: z.string().describe('The name of the station.'),
        address: z.string().describe('The address of the station.'),
        latitude: z.number().describe('The latitude of the location.'),
        longitude: z.number().describe('The longitude of the location.'),
        availability: z.string().describe('Live availability information.'),
        distance: z.number().describe('Distance in kilometers.'),
        estimatedTime: z.number().describe('Estimated travel time in minutes.'),
        fuelTypes: z
          .array(z.string())
          .optional()
          .describe('Available fuel types.'),
        chargeTypes: z
          .array(z.string())
          .optional()
          .describe('Available charge types.'),
      })
    )
    .describe('A list of nearby fuel stations or EV chargers.'),
  optimalRoute: z
    .string()
    .describe(
      'A summary of the optimal route to the nearest available station.'
    ),
});
export type FindFuelAndChargeOutput = z.infer<
  typeof FindFuelAndChargeOutputSchema
>;

// //////////////////////////////////////////////////////////////////////////////////
// Tools
// //////////////////////////////////////////////////////////////////////////////////

// Simulated data based on real petrol pumps near Alandi. In a real app, these would
// make API calls to a service like Google Maps Platform.
const MOCK_DATA = {
  'petrol pump': [
    {
      placeId: 'place_1',
      name: 'Tuljabhavani Bharat Petroleum & CNG',
      address: 'Talekar Park, Vahile Nagar, Dudulgaon, Maharashtra 412105',
      rating: 4.0,
      isOpen: true, // 24 hours
      distance: 1.8,
      lat: 18.6747594,
      lng: 73.8829554,
      hours: 'Open 24 hours',
    },
    {
      placeId: 'place_2',
      name: 'Hindustan Petroleum Corporation Limited (near Chovisawadi)',
      address: 'Gat No 117/1, Alandi Moshi Road, Haveli, Alandi Dewachi, Chovisawadi, Pune, Maharashtra 412105',
      rating: 4.0,
      isOpen: true,
      distance: 1.2,
      lat: 18.673011,
      lng: 73.8875673,
      hours: '6:00 AM–11:00 PM',
    },
    {
      placeId: 'place_3',
      name: 'Hindustan Petroleum Corporation Limited (Vishweshwar Nagar)',
      address: 'Hissa No 1, S No 148, Alandi Devachi, Vishweshwar Nagar, Chovisawadi, Haveli, Pune, Maharashtra 412105',
      rating: 3.8,
      isOpen: true,
      distance: 0.9,
      lat: 18.6678569,
      lng: 73.8905177,
      hours: '6:00 AM–11:00 PM',
    },
    {
      placeId: 'place_4',
      name: 'Hindustan Petroleum Corporation Limited (Gawde Patil Petroleum)',
      address: 'Gat No 147, Alandi-Markal Rd, Khed, Dhanore, Pune, Maharashtra 412105',
      rating: 4.0,
      isOpen: true,
      distance: 2.3,
      lat: 18.6698535,
      lng: 73.9188944,
      hours: 'Open 24 hours',
    },
    {
      placeId: 'place_5',
      name: 'BPCL Ghundare Patil petroleum MNGL CNG',
      address: 'Alandi-Markal Rd, Alandi, Pune, Maharashtra 412105',
      rating: 3.9,
      isOpen: true,
      distance: 2.1,
      lat: 18.6731521,
      lng: 73.9101024,
      hours: '6:00 AM–11:00 PM',
    },
    {
      placeId: 'place_6',
      name: 'INDIAN OIL (Thakur Vasti)',
      address: 'Thakur Vasti, Maharashtra 412105',
      rating: 3.4,
      isOpen: true,
      distance: 3.1,
      lat: 18.6837492,
      lng: 73.9026463,
      hours: '6:00 AM–10:00 PM',
    },
    {
      placeId: 'place_7',
      name: 'Bharat Petroleum Petrol & CNG Pump, RAHEE PETROLEUM',
      address: 'SOLUALANDI, Alandi-Markal Rd, Pune, Solu, Maharashtra 412105',
      rating: 4.1,
      isOpen: true,
      distance: 3.5,
      lat: 18.666481,
      lng: 73.940651,
      hours: 'Open 24 hours',
    }
  ],
  mechanic: [
    {
      placeId: 'mech_1',
      name: 'Star Auto Service',
      address: 'Alandi Devachi, Khad, Alandi',
      rating: 5.0,
      isOpen: true,
      distance: 1.2,
      lat: 18.675,
      lng: 73.899,
      hours: 'Open 24 hours',
    },
    {
      placeId: 'mech_2',
      name: 'Mauli Car Garej',
      address: 'near Tuljabhavani petrol pump, Dudulgaon',
      rating: 5.0,
      isOpen: true,
      distance: 1.9,
      lat: 18.664,
      lng: 73.851,
      hours: 'Open 24 hours',
    },
    {
      placeId: 'mech_3',
      name: 'Mauli Car Service',
      address: '1, Alandi - Moshi Rd, Alandi Rural',
      rating: 5.0,
      isOpen: true,
      distance: 2.2,
      lat: 18.673,
      lng: 73.89,
      hours: 'Open 24 hours',
    },
    {
      placeId: 'mech_4',
      name: 'Morya Auto Garage Service & Washing Center',
      address: 'Alandi-Markal Rd, Alandi',
      rating: 5.0,
      isOpen: true,
      distance: 1.7,
      lat: 18.676,
      lng: 73.91,
      hours: 'Open 24 hours',
    },
    {
      placeId: 'mech_5',
      name: 'Shree AS motors',
      address: 'Vahile complex, Alandi - Moshi Rd, Dudulgaon',
      rating: 4.9,
      isOpen: false,
      distance: 2.0,
      lat: 18.665,
      lng: 73.852,
      hours: 'Until 9:00 PM',
    }
  ],
  'towing service': [
    {
      placeId: 'tow_1',
      name: 'Rahul Towing Service',
      address: 'Lane No.1, Kalyani Nagar, Pune',
      rating: 4.9,
      isOpen: true,
      distance: 3.5,
      lat: 18.541,
      lng: 73.912,
      hours: 'Open 24 hours',
    },
    {
      placeId: 'tow_2',
      name: 'Anmol Towing Service',
      address: 'Laxmi Nagar, Yerawada, Pune',
      rating: 4.6,
      isOpen: true,
      distance: 2.9,
      lat: 18.551,
      lng: 73.892,
      hours: 'Open 24 hours',
    },
    {
      placeId: 'tow_3',
      name: 'Swami Towing Services',
      address: 'Shivajinagar, Pune',
      rating: 5.0,
      isOpen: true,
      distance: 3.3,
      lat: 18.53,
      lng: 73.855,
      hours: 'Open 24 hours',
    },
    {
      placeId: 'tow_4',
      name: 'Shree Swami Towing Service',
      address: 'Sr.No. 25/1/1, Pimple Gurav',
      rating: 5.0,
      isOpen: true,
      distance: 9.6,
      lat: 18.58,
      lng: 73.81,
      hours: 'Open 24 hours',
    },
    {
      placeId: 'tow_5',
      name: 'R K Towing Service',
      address: 'Pawar Wasti Rd, Lohegaon',
      rating: 5.0,
      isOpen: true,
      distance: 10.9,
      lat: 18.59,
      lng: 73.91,
      hours: 'Open 24 hours',
    },
  ],
  'puncture repair': [
    {
        placeId: 'punc_1',
        name: 'New Poona Tyre',
        address: 'Alandi Road, Opp. Bharat Petrol Pump, Pune',
        rating: 4.2,
        isOpen: true,
        distance: 1.8,
        lat: 18.66,
        lng: 73.88,
        hours: 'Open 24 hours'
    },
    {
        placeId: 'punc_2',
        name: 'Tyre Shoppe',
        address: 'Moshi-Alandi Road, Near Dehuroad, Pune',
        rating: 4.5,
        isOpen: false,
        distance: 2.5,
        lat: 18.68,
        lng: 73.86,
        hours: '9:00 AM - 9:00 PM'
    },
    {
      placeId: 'punc_3',
      name: 'Alandi Puncture Repair',
      address: 'Alandi Main Road, Near Bus Stand',
      rating: 4.8,
      isOpen: true,
      distance: 0.5,
      lat: 18.674095,
      lng: 73.894744,
      hours: 'Open 24 hours'
    }
  ]
};

const findNearbyPlaces = ai.defineTool(
  {
    name: 'findNearbyPlaces',
    description:
      'Finds nearby places of a specific category (e.g., "petrol pump", "mechanic", "towing service", "puncture repair").',
    inputSchema: z.object({
      category: z.string(),
      location: z.string().describe("The user's current location."),
    }),
    outputSchema: z.array(
      z.object({
        placeId: z.string(),
        name: z.string(),
        distance: z.number().describe('Distance in km'),
      })
    ),
  },
  async ({category, location}) => {
    console.log(`Searching for '${category}' near '${location}'`);
    const key = category.toLowerCase() as keyof typeof MOCK_DATA;
    return (MOCK_DATA[key] || []).map(p => ({ placeId: p.placeId, name: p.name, distance: p.distance }));
  }
);

const getPlaceDetails = ai.defineTool(
  {
    name: 'getPlaceDetails',
    description: 'Gets detailed information about a specific place.',
    inputSchema: z.object({placeId: z.string()}),
    outputSchema: z.object({
      name: z.string(),
      address: z.string(),
      rating: z.number(),
      isOpen: z.boolean(),
      lat: z.number(),
      lng: z.number(),
      hours: z.string(),
    }),
  },
  async ({placeId}) => {
    for (const category in MOCK_DATA) {
      const places =
        MOCK_DATA[category as keyof typeof MOCK_DATA];
      const place = places.find((p) => p.placeId === placeId);
      if (place) {
        return {
          name: place.name,
          address: place.address,
          rating: place.rating,
          isOpen: place.isOpen,
          lat: place.lat,
          lng: place.lng,
          hours: place.hours,
        };
      }
    }
    throw new Error('Place not found');
  }
);

const getDirections = ai.defineTool(
  {
    name: 'getDirections',
    description: 'Gets the best route to a destination.',
    inputSchema: z.object({
      origin: z.string(),
      destination: z.string().describe('The place ID of the destination'),
    }),
    outputSchema: z.object({
      distance: z.string(),
      duration: z.string(),
      summary: z.string().describe('A text summary of the route.'),
    }),
  },
  async ({origin, destination}) => {
    // This is a mock response. In production, this would call a real Directions API.
    let distance = "1.9 km";
    let duration = "6 mins";
    
    const allPlaces = Object.values(MOCK_DATA).flat();
    const destPlace = allPlaces.find(p => p.placeId === destination);

    if (destPlace) {
      distance = `${destPlace.distance} km`;
      duration = `${Math.round(destPlace.distance * 3)} mins`; // Estimate duration
    }

    return {
      distance: distance,
      duration: duration,
      summary: `The fastest route to ${destPlace?.name || 'your destination'} is via Alandi-Markal Rd, with light traffic.`,
    };
  }
);

// //////////////////////////////////////////////////////////////////////////////////
// Flow
// //////////////////////////////////////////////////////////////////////////////////

const prompt = `You are a helpful assistant for the RoadMate app. Your goal is to help users find essential vehicle services.

Use the provided tools to fulfill the user's request. The user's vehicle type is '{{vehicleType}}'.

1. Determine the category of service needed.
   - If the user provides a 'serviceType' in the input (like 'mechanic', 'towing service', or 'puncture repair'), use that as the primary category.
   - Otherwise, for '2W' or '4W' vehicles, it's 'petrol pump' if they need fuel. For 'EV's, it's 'EV charger'.
2. Use the 'findNearbyPlaces' tool to find a few options for the user's location: '{{currentLocation}}'.
3. For each of the top 3 results, use the 'getPlaceDetails' tool to get more information, including the hours.
4. For the best option (closest and currently open if possible), use the 'getDirections' tool to provide a route summary.
5. Compile all the information into the required output format. Be concise. For availability, use the 'isOpen' status to return "Available" or "Closed". For estimatedTime, parse the duration string from getDirections (e.g., "6 mins") and return only the number.
6. The final output must include latitude and longitude for each location.
7. If no places are found for the requested category, return an empty list of locations and an empty optimalRoute string.
`;

const findFuelAndChargeFlow = ai.defineFlow(
  {
    name: 'findFuelAndChargeFlow',
    inputSchema: FindFuelAndChargeInputSchema,
    outputSchema: FindFuelAndChargeOutputSchema,
    tools: [findNearbyPlaces, getPlaceDetails, getDirections],
  },
  async (input) => {
    const llmResponse = await ai.generate({
      prompt: prompt,
      model: 'googleai/gemini-1.5-flash',
      config: {temperature: 0.1},
      input,
      tools: [findNearbyPlaces, getPlaceDetails, getDirections],
    });

    const output = llmResponse.output();
    if (!output) {
      throw new Error('AI failed to generate a valid response.');
    }
    
    // Post-process to ensure data types are correct
    const finalOutput = FindFuelAndChargeOutputSchema.parse(output);
    finalOutput.locations.forEach(loc => {
        loc.estimatedTime = Math.round(loc.estimatedTime);
    });

    return finalOutput;
  }
);

export async function findFuelAndCharge(
  input: FindFuelAndChargeInput
): Promise<FindFuelAndChargeOutput> {
  return findFuelAndChargeFlow(input);
}
