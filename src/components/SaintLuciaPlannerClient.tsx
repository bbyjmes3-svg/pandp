"use client";

import React, { useState } from "react";
import { EXCURSION_OPTIONS, GeneratedTripPlan, RESORT_OPTIONS } from "@/lib/saint-lucia-data";
import { Navbar } from "./Navbar";
import { HeroPlannerForm, PlannerFormState } from "./HeroPlannerForm";
import { ItineraryView } from "./ItineraryView";
import { SavePlanModal } from "./SavePlanModal";
import { DestinationSections } from "./DestinationSections";

const INITIAL_FORM: PlannerFormState = {
  origin: "JFK",
  departDate: "2027-05-12",
  returnDate: "2027-05-17",
  adults: 2,
  vibe: "Honeymoon",
  budget: "Balanced ($4,500)",
};

const INITIAL_SAMPLE_PLAN: GeneratedTripPlan = {
  headline: "5-Night Honeymoon Escape to Emerald Saint Lucia",
  summary:
    "Crafted for 2 travelers flying from JFK into Hewanorra (UVF), pairing Sandals Grande St. Lucian in Gros Islet / Rodney Bay with iconic Piton sailing and Soufrière mineral baths.",
  nights: 5,
  estimatedFlightPerPerson: 520,
  estimatedTotalForGroup: 5380,
  flightNote:
    "Direct & 1-stop routes from JFK land at Hewanorra International (UVF) in southern Saint Lucia.",
  recommendedResort: RESORT_OPTIONS[0],
  alternateResort: RESORT_OPTIONS[1],
  recommendedTransfer: EXCURSION_OPTIONS[0],
  recommendedExcursions: EXCURSION_OPTIONS.slice(1),
  poweredBy: "curated",
  days: [
    {
      day: 1,
      title: "Touch Down at UVF & Settle Into Island Time",
      morning:
        "Land at Hewanorra International Airport (UVF) and meet your pre-booked private driver for a lush coastal ride north.",
      afternoon:
        "Check in at Sandals Grande St. Lucian, slip into the calm bay water, and unwind under the palms.",
      evening:
        "Enjoy waterfront grilled snapper and a chilled Piton beer as the sun sets over Rodney Bay.",
      localTip:
        "Keep sunglasses and motion bands handy for the scenic winding drive from UVF.",
    },
    {
      day: 2,
      title: "Pitons Catamaran Sail & Sulphur Springs",
      morning:
        "Step aboard a coastal catamaran gliding past Marigot Bay toward the towering twin Pitons of Soufrière.",
      afternoon:
        "Soak in the warm mineral mud baths at Sulphur Springs, rinse under Toraille Waterfall, and snorkel Sugar Beach.",
      evening:
        "Return up the coast at golden hour for a quiet candlelit dinner at the resort.",
      localTip:
        "Wear a dark swimsuit for the Sulphur Springs mud bath—volcanic minerals can tint light fabric.",
    },
    {
      day: 3,
      title: "Rainforest Calm & Cacao Estate Tasting",
      morning:
        "Start slow with Saint Lucian cocoa tea and uninterrupted views over the calm Caribbean Sea.",
      afternoon:
        "Book a rainforest spa session or visit a Soufrière cacao estate to craft dark chocolate from local beans.",
      evening:
        "Catch live acoustic steelpan music along the beach under warm trade winds.",
      localTip:
        "Early morning between 7:30 AM and 10:00 AM gives the clearest, cloud-free Piton views.",
    },
    {
      day: 4,
      title: "Pigeon Island Trails & Marigot Bay Cove",
      morning:
        "Walk shaded paths up to Fort Rodney on Pigeon Island for sweeping views across the channel toward Martinique.",
      afternoon:
        "Lounging and paddleboarding across emerald-fringed bays with calm shallow water.",
      evening:
        "Toast your final full evening with fresh spiny lobster by the marina.",
      localTip:
        "Bring comfortable sneakers for the short Fort Rodney lookout climb.",
    },
    {
      day: 5,
      title: "Final Morning Swim & Smooth UVF Departure",
      morning:
        "Take one last early ocean swim and enjoy fresh mango and island coffee before check-out.",
      afternoon:
        "Meet your private driver for an unhurried ride back to Hewanorra (UVF) ahead of your flight home.",
      evening:
        "Fly home with golden-hour views of Saint Lucia's emerald coastline.",
      localTip:
        "Leave at least 3 hours before international flights out of UVF for the drive and customs.",
    },
  ],
};

export function SaintLuciaPlannerClient() {
  const [form, setForm] = useState<PlannerFormState>(INITIAL_FORM);
  const [plan, setPlan] = useState<GeneratedTripPlan>(INITIAL_SAMPLE_PLAN);
  const [isSample, setIsSample] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isSaveOpen, setIsSaveOpen] = useState(false);

  async function handlePlanSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not build your trip plan.");
      }
      setPlan(data as GeneratedTripPlan);
      setIsSample(false);

      const resultsEl = document.getElementById("itinerary-results");
      resultsEl?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong building your trip plan."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F5EE] text-[#13251F]">
      <Navbar onOpenSaveModal={() => setIsSaveOpen(true)} />

      <main>
        <HeroPlannerForm
          form={form}
          onChange={setForm}
          onSubmit={handlePlanSubmit}
          isLoading={isLoading}
        />

        {errorMsg && (
          <div className="mx-auto mt-4 max-w-6xl px-4 sm:px-6">
            <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
              {errorMsg}
            </div>
          </div>
        )}

        <ItineraryView
          plan={plan}
          form={form}
          isSample={isSample}
          onOpenSaveModal={() => setIsSaveOpen(true)}
        />

        <DestinationSections form={form} />
      </main>

      <SavePlanModal
        isOpen={isSaveOpen}
        onClose={() => setIsSaveOpen(false)}
        form={form}
        plan={plan}
      />
    </div>
  );
}
