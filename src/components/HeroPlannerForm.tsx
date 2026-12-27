"use client";

import React from "react";
import Image from "next/image";
import {
  Calendar,
  Compass,
  Loader2,
  MapPin,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";
import {
  BudgetTier,
  POPULAR_ORIGINS,
  TripVibe,
} from "@/lib/saint-lucia-data";

export interface PlannerFormState {
  origin: string;
  departDate: string;
  returnDate: string;
  adults: number;
  vibe: TripVibe;
  budget: BudgetTier;
}

interface HeroPlannerFormProps {
  form: PlannerFormState;
  onChange: (next: PlannerFormState) => void;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
}

const VIBES: TripVibe[] = [
  "Honeymoon",
  "Relax & Wellness",
  "Adventure",
  "Family",
];

const BUDGETS: BudgetTier[] = [
  "Thoughtful ($2,500)",
  "Balanced ($4,500)",
  "Luxury ($8,500+)",
];

export function HeroPlannerForm({
  form,
  onChange,
  onSubmit,
  isLoading,
}: HeroPlannerFormProps) {
  return (
    <section id="top" className="relative">
      {/* Lush Saint Lucia Pitons Hero */}
      <div className="relative min-h-[470px] w-full overflow-hidden sm:min-h-[520px]">
        <Image
          src="/images/hero-pitons.jpg"
          alt="Twin Pitons rising over emerald Caribbean water in Saint Lucia at golden hour"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(16, 48, 39, 0.88) 0%, rgba(19, 59, 48, 0.62) 52%, rgba(19, 59, 48, 0.25) 100%)",
          }}
        />

        <div className="relative mx-auto flex max-w-6xl flex-col justify-center px-4 pb-28 pt-14 sm:px-6 sm:pb-32 sm:pt-20">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E8D7B4]/35 bg-[#133B30]/60 px-3.5 py-1 text-xs font-medium tracking-wide text-[#F3E5C8] backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5 text-[#E8B86D]" />
              Hewanorra (UVF) • Soufrière • Rodney Bay
            </span>

            <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#FFFDF8] sm:text-5xl lg:text-6xl">
              Your Saint Lucia Escape,
              <span className="block text-[#E8D7B4]">
                Curated in Seconds.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#E5EFE9]/95 sm:text-lg">
              Compare flights into Hewanorra (UVF), serene rainforest resorts,
              and Piton excursions—tailored around your dates, pace, and budget.
            </p>
          </div>
        </div>
      </div>

      {/* Overlapping Trip Planner Card */}
      <div
        id="planner"
        className="relative z-10 mx-auto -mt-20 max-w-6xl px-4 sm:-mt-24 sm:px-6"
      >
        <form
          onSubmit={onSubmit}
          className="rounded-3xl border border-[#D5E4DA] bg-[#FFFDF8] p-5 shadow-[0_20px_50px_-15px_rgba(19,59,48,0.18)] sm:p-7"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#133B30]">
                Design Your Saint Lucia Trip
              </h2>
              <p className="text-xs text-[#4D645B] sm:text-sm">
                Enter your departure city and travel style to generate a complete island itinerary.
              </p>
            </div>
            <div className="hidden items-center gap-1.5 rounded-full bg-[#E5EFE9] px-3 py-1 text-xs font-medium text-[#1F5B48] sm:inline-flex">
              <Compass className="h-3.5 w-3.5" />
              Tailored to UVF arrivals
            </div>
          </div>

          {/* Primary Inputs Grid */}
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
            {/* Departure Airport */}
            <div className="rounded-2xl border border-[#D5E4DA] bg-[#F7F5EE] p-3.5 transition-colors focus-within:border-[#1F5B48]">
              <label
                htmlFor="origin"
                className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#4D645B]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#1F5B48]" />
                Flying From
              </label>
              <input
                id="origin"
                type="text"
                maxLength={3}
                value={form.origin}
                onChange={(e) =>
                  onChange({ ...form, origin: e.target.value.toUpperCase() })
                }
                placeholder="JFK"
                className="mt-1 w-full bg-transparent text-base font-semibold text-[#13251F] outline-none placeholder:text-[#8CA199]"
              />
              <div className="mt-2 flex flex-wrap gap-1">
                {POPULAR_ORIGINS.slice(0, 4).map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => onChange({ ...form, origin: item.code })}
                    className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold transition-colors ${
                      form.origin === item.code
                        ? "bg-[#133B30] text-white"
                        : "bg-white text-[#4D645B] hover:bg-[#E5EFE9]"
                    }`}
                  >
                    {item.code}
                  </button>
                ))}
              </div>
            </div>

            {/* Check-in Date */}
            <div className="rounded-2xl border border-[#D5E4DA] bg-[#F7F5EE] p-3.5 transition-colors focus-within:border-[#1F5B48]">
              <label
                htmlFor="departDate"
                className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#4D645B]"
              >
                <Calendar className="h-3.5 w-3.5 text-[#1F5B48]" />
                Arrive (UVF)
              </label>
              <input
                id="departDate"
                type="date"
                value={form.departDate}
                onChange={(e) =>
                  onChange({ ...form, departDate: e.target.value })
                }
                className="mt-1.5 w-full bg-transparent text-sm font-semibold text-[#13251F] outline-none"
              />
            </div>

            {/* Check-out Date */}
            <div className="rounded-2xl border border-[#D5E4DA] bg-[#F7F5EE] p-3.5 transition-colors focus-within:border-[#1F5B48]">
              <label
                htmlFor="returnDate"
                className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#4D645B]"
              >
                <Calendar className="h-3.5 w-3.5 text-[#1F5B48]" />
                Depart
              </label>
              <input
                id="returnDate"
                type="date"
                value={form.returnDate}
                onChange={(e) =>
                  onChange({ ...form, returnDate: e.target.value })
                }
                className="mt-1.5 w-full bg-transparent text-sm font-semibold text-[#13251F] outline-none"
              />
            </div>

            {/* Travelers */}
            <div className="rounded-2xl border border-[#D5E4DA] bg-[#F7F5EE] p-3.5 transition-colors focus-within:border-[#1F5B48]">
              <label
                htmlFor="adults"
                className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#4D645B]"
              >
                <Users className="h-3.5 w-3.5 text-[#1F5B48]" />
                Travelers
              </label>
              <select
                id="adults"
                value={form.adults}
                onChange={(e) =>
                  onChange({ ...form, adults: Number(e.target.value) })
                }
                className="mt-1.5 w-full bg-transparent text-sm font-semibold text-[#13251F] outline-none"
              >
                {[1, 2, 3, 4, 5, 6].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? "Adult" : "Adults"}
                  </option>
                ))}
              </select>
            </div>

            {/* Budget */}
            <div className="rounded-2xl border border-[#D5E4DA] bg-[#F7F5EE] p-3.5 transition-colors focus-within:border-[#1F5B48]">
              <label
                htmlFor="budget"
                className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#4D645B]"
              >
                <Wallet className="h-3.5 w-3.5 text-[#1F5B48]" />
                Trip Budget
              </label>
              <select
                id="budget"
                value={form.budget}
                onChange={(e) =>
                  onChange({ ...form, budget: e.target.value as BudgetTier })
                }
                className="mt-1.5 w-full bg-transparent text-sm font-semibold text-[#13251F] outline-none"
              >
                {BUDGETS.map((tier) => (
                  <option key={tier} value={tier}>
                    {tier}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Vibe Selector + Primary CTA */}
          <div className="mt-4 flex flex-col justify-between gap-4 border-t border-[#E5EFE9] pt-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-[#4D645B]">
                Vibe:
              </span>
              {VIBES.map((vibe) => (
                <button
                  key={vibe}
                  type="button"
                  onClick={() => onChange({ ...form, vibe })}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                    form.vibe === vibe
                      ? "bg-[#133B30] text-white shadow-sm"
                      : "bg-[#E5EFE9] text-[#1F5B48] hover:bg-[#D5E4DA]"
                  }`}
                >
                  {vibe}
                </button>
              ))}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1F5B48] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#133B30] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Crafting Your Plan...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 text-[#E8D7B4]" />
                  <span>Create My Trip Plan</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
