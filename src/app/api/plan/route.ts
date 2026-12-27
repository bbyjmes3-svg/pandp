import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import {
  BudgetTier,
  EXCURSION_OPTIONS,
  GeneratedTripPlan,
  ItineraryDay,
  RESORT_OPTIONS,
  ResortOption,
  TripVibe,
} from "@/lib/saint-lucia-data";

interface PlanRequestBody {
  origin: string;
  departDate: string;
  returnDate: string;
  adults: number;
  vibe: TripVibe;
  budget: BudgetTier;
}

function calculateNights(departDate: string, returnDate: string): number {
  const start = new Date(departDate);
  const end = new Date(returnDate);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return 5;
  }
  const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(2, Math.min(14, diff || 5));
}

function estimateFlightFare(origin: string): number {
  const code = origin.toUpperCase().slice(0, 3);
  const fareMap: Record<string, number> = {
    MIA: 390,
    ATL: 460,
    CLT: 470,
    JFK: 520,
    EWR: 520,
    ORD: 560,
    YYZ: 590,
    LHR: 780,
  };
  return fareMap[code] ?? 540;
}

function selectResorts(vibe: TripVibe, budget: BudgetTier): [ResortOption, ResortOption] {
  const scored = RESORT_OPTIONS.map((resort) => {
    let score = 0;
    if (resort.vibes.includes(vibe)) score += 3;
    if (resort.budgetMatch.includes(budget)) score += 3;
    if (vibe === "Honeymoon" && resort.isSandals) score += 1;
    return { resort, score };
  }).sort((a, b) => b.score - a.score);

  return [scored[0].resort, scored[1].resort];
}

function buildCuratedDays(nights: number, vibe: TripVibe, resort: ResortOption): ItineraryDay[] {
  const templates: ItineraryDay[] = [
    {
      day: 1,
      title: "Touch Down at UVF & Settle Into Island Time",
      morning: `Land at Hewanorra International Airport (UVF) and meet your private driver outside arrivals for a scenic coastal ride (${resort.driveFromUvf}).`,
      afternoon: `Check in at ${resort.name}, unpack, and take your first slow swim as the trade winds roll in.`,
      evening: "Enjoy grilled catch of the day and a chilled Piton beer at sunset—keep night one unhurried.",
      localTip: "Bring motion-comfort bands if you're sensitive to curves on the lush mountain road from UVF.",
    },
    {
      day: 2,
      title: "Pitons Sail, Sulphur Springs & Waterfall Rinse",
      morning: "Step aboard a coastal catamaran gliding past Marigot Bay toward the towering twin Pitons of Soufrière.",
      afternoon: "Soak in the mineral-rich volcanic mud baths at Sulphur Springs, then rinse beneath Toraille Waterfall and snorkel Sugar Beach.",
      evening: "Unwind back at the resort with a warm rainforest breeze and Creole-spiced dinner.",
      localTip: "Wear an older dark swimsuit for the Sulphur Springs mud bath—minerals can tint light fabrics.",
    },
    {
      day: 3,
      title:
        vibe === "Adventure"
          ? "Sunrise Gros Piton Summit & Emerald Cove"
          : "Rainforest Calm, Cocoa Groves & Golden Hour",
      morning:
        vibe === "Adventure"
          ? "Start early with a local guide up Gros Piton for panoramic ridge views over the Caribbean Sea."
          : "Wake slow with local Saint Lucian cocoa tea and walk shaded cacao trails in Soufrière.",
      afternoon:
        vibe === "Family"
          ? "Easy afternoon paddleboarding and calm snorkeling right along the bay."
          : "Poolside reading, botanical spa treatment, or craft dark chocolate bean-to-bar overlooking Petit Piton.",
      evening:
        vibe === "Honeymoon"
          ? "Private candlelit beach or cliffside dinner facing the Piton silhouette."
          : "Stroll along the waterfront for fresh fruit sorbet and live acoustic steelpan.",
      localTip: "Morning light between 7:30 AM and 10:00 AM gives the clearest, cloud-free Piton views.",
    },
    {
      day: 4,
      title: "Castries Markets, Marigot Bay & Island Flavors",
      morning: "Browse the vibrant Castries morning market for island spices, nutmeg, cinnamon, and handmade straw crafts.",
      afternoon: "Cruise or relax at emerald-fringed Marigot Bay, one of the most sheltered coves in the Caribbean.",
      evening: "Sample fresh spiny lobster or green fig & saltfish at a seaside kitchen in Rodney Bay.",
      localTip: "Carry small USD or Eastern Caribbean Dollars (XCD) for market spices and roadside coconut stands.",
    },
    {
      day: 5,
      title: "Reduit Beach Morning & Smooth UVF Departure",
      morning: "One final early ocean dip before packing up—squeeze in breakfast with papaya and island coffee.",
      afternoon: "Depart with your pre-booked private driver back to Hewanorra (UVF) in plenty of time for customs.",
      evening: "Take off with golden-hour views of Saint Lucia's emerald coastline.",
      localTip: "Allow at least 3 hours before international flights out of UVF to cover the scenic drive and check-in.",
    },
  ];

  const days: ItineraryDay[] = [];
  for (let i = 0; i < nights; i++) {
    const base = templates[Math.min(i, templates.length - 1)];
    if (i === nights - 1 && nights > 1) {
      days.push({ ...templates[4], day: i + 1 });
    } else if (i >= 4 && i < nights - 1) {
      days.push({
        day: i + 1,
        title: "Pigeon Island National Landmark & Beach Day",
        morning: "Walk the shaded grassy trails of Pigeon Island up to Fort Rodney for sweeping views over Rodney Bay.",
        afternoon: "Spend the afternoon lounging on quiet sandy coves with crystal-clear shallow water.",
        evening: "If it's a Friday, experience the legendary Gros Islet Street Party for grilled seafood and soca.",
        localTip: "Wear sneakers for the short Fort Rodney climb—the view stretches all the way to Martinique on clear days.",
      });
    } else {
      days.push({ ...base, day: i + 1 });
    }
  }
  return days;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<PlanRequestBody>;
    const origin = (body.origin || "JFK").toUpperCase().slice(0, 3);
    const departDate = body.departDate || "2027-05-12";
    const returnDate = body.returnDate || "2027-05-17";
    const adults = Math.max(1, Math.min(10, Number(body.adults) || 2));
    const vibe: TripVibe = body.vibe || "Honeymoon";
    const budget: BudgetTier = body.budget || "Balanced ($4,500)";

    const nights = calculateNights(departDate, returnDate);
    const estimatedFlightPerPerson = estimateFlightFare(origin);
    const [recommendedResort, alternateResort] = selectResorts(vibe, budget);
    const recommendedTransfer = EXCURSION_OPTIONS[0];
    const recommendedExcursions = EXCURSION_OPTIONS.slice(1);

    const estimatedStay = recommendedResort.nightlyEstimate * nights;
    const estimatedTours =
      (recommendedTransfer.pricePerPerson + 155) * adults;
    const estimatedTotalForGroup =
      estimatedFlightPerPerson * adults + estimatedStay + estimatedTours;

    const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
    let headline = `${nights}-Night ${vibe} Escape to Emerald Saint Lucia`;
    let summary = `Crafted for ${adults} ${adults === 1 ? "traveler" : "travelers"} flying from ${origin} into Hewanorra (UVF), pairing ${recommendedResort.name} in ${recommendedResort.area} with iconic Piton experiences.`;
    let days = buildCuratedDays(nights, vibe, recommendedResort);
    let poweredBy: "live" | "curated" = "curated";

    if (apiKey) {
      try {
        const ai = new GoogleGenAI({ apiKey });
        const prompt = `You are a calm, warm, expert Saint Lucia travel curator. Build a personalized ${nights}-day itinerary for ${adults} traveler(s) flying from ${origin} to Hewanorra International Airport (UVF) from ${departDate} to ${returnDate}.
Travel style: ${vibe}
Budget tier: ${budget}
Primary stay matched: ${recommendedResort.name} (${recommendedResort.area}, ${recommendedResort.driveFromUvf})

Guidelines:
- Tone: calm, warm, inviting, lush, authentic Saint Lucia (mention Pitons, Soufrière, Rodney Bay, cocoa tea, UVF coastal drive, Sulphur Springs, Sugar Beach where relevant).
- Never mention AI or artificial intelligence.
- Return exact JSON matching the schema with ${nights} days.`;

        const interaction = await ai.interactions.create({
          model: "gemini-4-hydrogen",
          input: prompt,
          response_format: {
            type: "text",
            mime_type: "application/json",
            schema: {
              type: "object",
              properties: {
                headline: { type: "string" },
                summary: { type: "string" },
                days: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      day: { type: "integer" },
                      title: { type: "string" },
                      morning: { type: "string" },
                      afternoon: { type: "string" },
                      evening: { type: "string" },
                      localTip: { type: "string" },
                    },
                    required: ["day", "title", "morning", "afternoon", "evening", "localTip"],
                  },
                },
              },
              required: ["headline", "summary", "days"],
            },
          },
        });

        const rawText = interaction.output_text;
        if (rawText) {
          const parsed = JSON.parse(rawText) as {
            headline?: string;
            summary?: string;
            days?: ItineraryDay[];
          };
          if (parsed.headline && parsed.summary && Array.isArray(parsed.days) && parsed.days.length > 0) {
            headline = parsed.headline;
            summary = parsed.summary;
            days = parsed.days;
            poweredBy = "live";
          }
        }
      } catch (err) {
        console.warn("Falling back to curated Saint Lucia itinerary:", err);
      }
    }

    const plan: GeneratedTripPlan = {
      headline,
      summary,
      nights,
      estimatedFlightPerPerson,
      estimatedTotalForGroup,
      flightNote: `Direct & 1-stop routes from ${origin} land at Hewanorra International (UVF) in southern Saint Lucia.`,
      recommendedResort,
      alternateResort,
      recommendedTransfer,
      recommendedExcursions,
      days,
      poweredBy,
    };

    return NextResponse.json(plan);
  } catch (error) {
    console.error("Failed to generate trip plan:", error);
    return NextResponse.json(
      { error: "Unable to create your Saint Lucia trip plan right now." },
      { status: 400 }
    );
  }
}
