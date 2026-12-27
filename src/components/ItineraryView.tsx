"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Bookmark,
  Car,
  CheckCircle2,
  Clock,
  Plane,
  ShieldCheck,
  Sun,
} from "lucide-react";
import {
  buildExcursionBookingUrl,
  buildFlightBookingUrl,
  buildResortBookingUrl,
  siteConfig,
} from "@/lib/config";
import { GeneratedTripPlan } from "@/lib/saint-lucia-data";
import { PlannerFormState } from "./HeroPlannerForm";

interface ItineraryViewProps {
  plan: GeneratedTripPlan;
  form: PlannerFormState;
  isSample: boolean;
  onOpenSaveModal: () => void;
}

export function ItineraryView({
  plan,
  form,
  isSample,
  onOpenSaveModal,
}: ItineraryViewProps) {
  const flightUrl = buildFlightBookingUrl({
    origin: form.origin,
    departDate: form.departDate,
    returnDate: form.returnDate,
    adults: form.adults,
  });

  const primaryResortUrl = buildResortBookingUrl({
    resortName: plan.recommendedResort.name,
    isSandals: plan.recommendedResort.isSandals,
    checkIn: form.departDate,
    checkOut: form.returnDate,
    adults: form.adults,
  });

  const altResortUrl = buildResortBookingUrl({
    resortName: plan.alternateResort.name,
    isSandals: plan.alternateResort.isSandals,
    checkIn: form.departDate,
    checkOut: form.returnDate,
    adults: form.adults,
  });

  const transferUrl = buildExcursionBookingUrl(
    plan.recommendedTransfer.viatorQuery
  );
  const topExcursion = plan.recommendedExcursions[0];
  const excursionUrl = buildExcursionBookingUrl(topExcursion.viatorQuery);

  return (
    <section
      id="itinerary-results"
      className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-14"
    >
      {/* Plan Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#D5E4DA] pb-6 md:flex-row md:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5EFE9] px-3 py-1 text-xs font-semibold text-[#1F5B48]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {isSample ? "Sample Itinerary Preview" : "Custom Saint Lucia Plan Ready"}
            </span>
            <span className="text-xs font-medium text-[#4D645B]">
              {plan.nights} Nights • {form.origin} → UVF • {form.adults}{" "}
              {form.adults === 1 ? "Guest" : "Guests"}
            </span>
          </div>

          <h2 className="mt-2.5 font-serif text-3xl font-semibold text-[#133B30] sm:text-4xl">
            {plan.headline}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#4D645B] sm:text-base">
            {plan.summary}
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-start gap-2 md:items-end">
          <div className="text-left md:text-right">
            <span className="block text-xs font-medium uppercase tracking-wider text-[#4D645B]">
              Estimated Trip Total
            </span>
            <span className="font-serif text-2xl font-semibold text-[#133B30]">
              ${plan.estimatedTotalForGroup.toLocaleString()}
            </span>
          </div>
          <button
            type="button"
            onClick={onOpenSaveModal}
            className="inline-flex items-center gap-2 rounded-full border border-[#133B30] bg-[#133B30] px-5 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#1F5B48]"
          >
            <Bookmark className="h-3.5 w-3.5 text-[#E8D7B4]" />
            <span>Email Me This Itinerary</span>
          </button>
        </div>
      </div>

      {/* 3-Layer Booking Stack: Flights -> Featured Stay -> Transfer & Tour */}
      <div className="mt-7 grid gap-5 lg:grid-cols-3">
        {/* Card 1: Flights to UVF */}
        <div className="flex flex-col justify-between rounded-3xl border border-[#D5E4DA] bg-[#FFFDF8] p-5 shadow-sm">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5EFE9] px-3 py-1 text-xs font-semibold text-[#1F5B48]">
                <Plane className="h-3.5 w-3.5" />
                Step 1 • Flights
              </span>
              <span className="text-xs font-semibold text-[#4D645B]">
                {form.origin} → UVF
              </span>
            </div>

            <div className="mt-4 rounded-2xl bg-[#F7F5EE] p-4">
              <div className="flex items-baseline justify-between">
                <div>
                  <p className="text-xs font-medium text-[#4D645B]">
                    Hewanorra International
                  </p>
                  <p className="mt-0.5 font-serif text-2xl font-semibold text-[#133B30]">
                    ~${plan.estimatedFlightPerPerson}
                    <span className="font-sans text-xs font-normal text-[#4D645B]">
                      {" "}
                      / person
                    </span>
                  </p>
                </div>
                <span className="rounded-lg bg-[#E5EFE9] px-2.5 py-1 text-xs font-semibold text-[#133B30]">
                  Roundtrip
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#4D645B]">
                {plan.flightNote}
              </p>
            </div>

            <div className="mt-4 space-y-1.5 text-xs text-[#4D645B]">
              <p>• Depart: {form.departDate}</p>
              <p>• Return: {form.returnDate}</p>
              <p>• Travelers: {form.adults}</p>
            </div>
          </div>

          <a
            href={flightUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#1F5B48] bg-white px-5 py-3 text-sm font-semibold text-[#133B30] transition-all hover:bg-[#1F5B48] hover:text-white"
          >
            <span>Check Live Flight Prices</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Card 2: Featured Resort Stay */}
        <div className="flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#1F5B48] bg-[#FFFDF8] shadow-md">
          <div>
            <div className="relative h-44 w-full overflow-hidden">
              <Image
                src={plan.recommendedResort.image}
                alt={plan.recommendedResort.name}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
              <span className="absolute left-3.5 top-3.5 rounded-full bg-[#133B30]/90 px-3 py-1 text-xs font-semibold text-[#E8D7B4] backdrop-blur-sm">
                Best {form.vibe} Match
              </span>
            </div>

            <div className="p-5 pb-0">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1F5B48]">
                    Step 2 • {plan.recommendedResort.area}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#133B30]">
                    {plan.recommendedResort.name}
                  </h3>
                </div>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-[#4D645B]">
                {plan.recommendedResort.description}
              </p>

              <div className="mt-3 flex items-center justify-between rounded-xl bg-[#F7F5EE] px-3.5 py-2.5 text-xs">
                <span className="font-semibold text-[#133B30]">
                  ~${plan.recommendedResort.nightlyEstimate}/night
                </span>
                <span className="text-[#4D645B]">
                  {plan.recommendedResort.driveFromUvf}
                </span>
              </div>
            </div>
          </div>

          <div className="p-5">
            <a
              href={primaryResortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1F5B48] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#133B30]"
            >
              <span>View Resort Availability</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={altResortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 block text-center text-xs font-medium text-[#4D645B] underline-offset-4 hover:text-[#133B30] hover:underline"
            >
              Alternative: {plan.alternateResort.name} (~$
              {plan.alternateResort.nightlyEstimate}/night)
            </a>
          </div>
        </div>

        {/* Card 3: UVF Transfer & Signature Excursion */}
        <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#D5E4DA] bg-[#FFFDF8] shadow-sm">
          <div>
            <div className="relative h-44 w-full overflow-hidden">
              <Image
                src={topExcursion.image}
                alt={topExcursion.title}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
              <span className="absolute left-3.5 top-3.5 rounded-full bg-[#FFFDF8]/90 px-3 py-1 text-xs font-semibold text-[#133B30] backdrop-blur-sm">
                Step 3 • Transfers & Tours
              </span>
            </div>

            <div className="p-5 pb-0">
              <h3 className="font-serif text-xl font-semibold text-[#133B30]">
                {topExcursion.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4D645B]">
                {topExcursion.summary}
              </p>

              <div className="mt-3 rounded-xl border border-[#D5E4DA] bg-[#F7F5EE] p-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#133B30]">
                    <Car className="h-3.5 w-3.5 text-[#1F5B48]" />
                    Private UVF Airport Transfer
                  </span>
                  <span className="font-semibold text-[#1F5B48]">
                    ~${plan.recommendedTransfer.pricePerPerson}/pp
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[#4D645B]">
                  Pre-book your ride from Hewanorra so you skip airport taxi lines.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 p-5">
            <a
              href={transferUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 rounded-full border border-[#D5E4DA] bg-[#F7F5EE] px-3 py-2.5 text-xs font-semibold text-[#133B30] transition-colors hover:bg-[#E5EFE9]"
            >
              <span>UVF Transfer</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={excursionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 rounded-full bg-[#133B30] px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1F5B48]"
            >
              <span>Book Catamaran</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Calm Travel Insurance Strip */}
      <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#D5E4DA] bg-[#E5EFE9]/70 px-5 py-3.5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-5 w-5 shrink-0 text-[#1F5B48]" />
          <p className="text-xs text-[#13251F] sm:text-sm">
            <strong className="font-semibold text-[#133B30]">
              Protect your Caribbean trip:
            </strong>{" "}
            Cover tropical weather delays, missed connections, and island medical care before you fly.
          </p>
        </div>
        <a
          href={siteConfig.affiliate.insuranceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#FFFDF8] px-4 py-1.5 text-xs font-semibold text-[#133B30] shadow-xs transition-colors hover:bg-[#133B30] hover:text-white"
        >
          <span>Check Travel Cover</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Day-by-Day Saint Lucia Schedule */}
      <div className="mt-10">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="font-serif text-2xl font-semibold text-[#133B30]">
            Your Day-by-Day Island Flow
          </h3>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4D645B]">
            <Clock className="h-3.5 w-3.5 text-[#1F5B48]" />
            Unhurried Caribbean pace
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {plan.days.map((day) => (
            <div
              key={day.day}
              className="rounded-2xl border border-[#D5E4DA] bg-[#FFFDF8] p-5 transition-shadow hover:shadow-sm"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#133B30] text-xs font-bold text-[#E8D7B4]">
                  {day.day}
                </span>
                <h4 className="font-serif text-xl font-semibold text-[#133B30]">
                  {day.title}
                </h4>
              </div>

              <div className="mt-3.5 space-y-2 text-xs leading-relaxed text-[#4D645B] sm:text-sm">
                <p>
                  <strong className="font-semibold text-[#13251F]">Morning:</strong>{" "}
                  {day.morning}
                </p>
                <p>
                  <strong className="font-semibold text-[#13251F]">Afternoon:</strong>{" "}
                  {day.afternoon}
                </p>
                <p>
                  <strong className="font-semibold text-[#13251F]">Evening:</strong>{" "}
                  {day.evening}
                </p>
              </div>

              <div className="mt-3.5 flex items-start gap-2 rounded-xl bg-[#E5EFE9]/75 px-3 py-2 text-xs text-[#133B30]">
                <Sun className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C78A3B]" />
                <span>
                  <strong>Local Note:</strong> {day.localTip}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
