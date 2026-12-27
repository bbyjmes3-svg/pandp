"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Compass, MapPin, Palmtree, PlaneLanding } from "lucide-react";
import {
  buildExcursionBookingUrl,
  buildResortBookingUrl,
  siteConfig,
} from "@/lib/config";
import { EXCURSION_OPTIONS, RESORT_OPTIONS } from "@/lib/saint-lucia-data";
import { PlannerFormState } from "./HeroPlannerForm";

interface DestinationSectionsProps {
  form: PlannerFormState;
}

const AREAS = [
  "All Areas",
  "Soufrière (Pitons)",
  "Gros Islet / Rodney Bay",
  "Marigot Bay",
] as const;

export function DestinationSections({ form }: DestinationSectionsProps) {
  const [selectedArea, setSelectedArea] =
    useState<(typeof AREAS)[number]>("All Areas");

  const filteredResorts =
    selectedArea === "All Areas"
      ? RESORT_OPTIONS
      : RESORT_OPTIONS.filter((r) => r.area === selectedArea);

  return (
    <>
      {/* Curated Saint Lucia Stays */}
      <section id="stays" className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1F5B48]">
              Where to Wake Up
            </span>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#133B30] sm:text-4xl">
              Saint Lucia Stays We Love
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {AREAS.map((area) => (
              <button
                key={area}
                type="button"
                onClick={() => setSelectedArea(area)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  selectedArea === area
                    ? "bg-[#133B30] text-white"
                    : "bg-[#E5EFE9] text-[#1F5B48] hover:bg-[#D5E4DA]"
                }`}
              >
                {area}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredResorts.map((resort) => {
            const url = buildResortBookingUrl({
              resortName: resort.name,
              isSandals: resort.isSandals,
              checkIn: form.departDate,
              checkOut: form.returnDate,
              adults: form.adults,
            });

            return (
              <div
                key={resort.id}
                className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#D5E4DA] bg-[#FFFDF8] shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={resort.image}
                      alt={resort.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-[#133B30]/85 px-3 py-1 text-[11px] font-semibold text-[#E8D7B4] backdrop-blur-sm">
                      {resort.category}
                    </span>
                  </div>

                  <div className="p-5 pb-0">
                    <p className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#1F5B48]">
                      <MapPin className="h-3 w-3" />
                      {resort.area}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-[#133B30]">
                      {resort.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#C78A3B]">
                      {resort.highlight}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#4D645B]">
                      {resort.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-5">
                  <div>
                    <span className="text-sm font-bold text-[#133B30]">
                      ~${resort.nightlyEstimate}
                    </span>
                    <span className="text-xs text-[#4D645B]"> / night</span>
                    <span className="block text-[11px] text-[#4D645B]">
                      {resort.driveFromUvf}
                    </span>
                  </div>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#E5EFE9] px-4 py-2 text-xs font-semibold text-[#133B30] transition-colors hover:bg-[#1F5B48] hover:text-white"
                  >
                    <span>Check Rates</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Signature Island Experiences */}
      <section id="experiences" className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1F5B48]">
          Beyond the Beach
        </span>
        <h2 className="mt-1 font-serif text-3xl font-semibold text-[#133B30] sm:text-4xl">
          Signature Island Experiences
        </h2>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EXCURSION_OPTIONS.map((tour) => (
            <div
              key={tour.id}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#D5E4DA] bg-[#FFFDF8] shadow-xs"
            >
              <div>
                <div className="relative h-40 w-full overflow-hidden">
                  <Image
                    src={tour.image}
                    alt={tour.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#FFFDF8]/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#133B30]">
                    {tour.tag}
                  </span>
                </div>
                <div className="p-4 pb-0">
                  <h3 className="font-serif text-lg font-semibold leading-snug text-[#133B30]">
                    {tour.title}
                  </h3>
                  <p className="mt-1 text-[11px] font-medium text-[#1F5B48]">
                    {tour.duration}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#4D645B]">
                    {tour.summary}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between p-4">
                <span className="text-sm font-bold text-[#133B30]">
                  ~${tour.pricePerPerson}
                  <span className="text-xs font-normal text-[#4D645B]"> / pp</span>
                </span>
                <a
                  href={buildExcursionBookingUrl(tour.viatorQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-[#133B30] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1F5B48]"
                >
                  <span>Reserve</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* UVF vs SLU Airport Guide */}
      <section id="uvf-guide" className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <div className="overflow-hidden rounded-3xl bg-[#133B30] p-6 text-[#FFFDF8] shadow-lg sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1F5B48] px-3 py-1 text-xs font-semibold text-[#E8D7B4]">
                <PlaneLanding className="h-3.5 w-3.5" />
                First-Timer Essential
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
                Landing in Saint Lucia: UVF vs. SLU
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#D5E4DA]">
                Saint Lucia has two airports. Knowing which one you land at prevents
                expensive transfer surprises—especially on the scenic mountain road
                up to Soufrière or Rodney Bay.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
                  <h3 className="font-serif text-xl font-semibold text-[#E8D7B4]">
                    UVF • Hewanorra (South)
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#E5EFE9]">
                    Handles international flights from the US, Canada, and UK. Expect a
                    40-minute drive to Soufrière or 70–85 minutes to Rodney Bay.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
                  <h3 className="font-serif text-xl font-semibold text-[#E8D7B4]">
                    SLU • George F. L. Charles (North)
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#E5EFE9]">
                    Used for short regional Caribbean island-hoppers. Just 15–20
                    minutes from Castries and Rodney Bay resorts.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E8D7B4]/25 bg-[#1B4A3D] p-6 lg:col-span-5">
              <Compass className="h-6 w-6 text-[#E8D7B4]" />
              <h3 className="mt-3 font-serif text-2xl font-semibold">
                Skip the UVF Taxi Line
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#D5E4DA] sm:text-sm">
                Pre-book a private air-conditioned SUV transfer (or a 10-minute
                scenic helicopter hop) directly to your resort before boarding.
              </p>
              <a
                href={buildExcursionBookingUrl("UVF Hewanorra private airport transfer")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#E8D7B4] px-5 py-3 text-sm font-semibold text-[#133B30] transition-colors hover:bg-white"
              >
                <span>Compare UVF Transfers</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Calm Emerald Footer */}
      <footer className="mt-20 border-t border-[#D5E4DA] bg-[#133B30] text-[#E5EFE9]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <span className="font-serif text-2xl font-semibold text-[#FFFDF8]">
                {siteConfig.brandName}
              </span>
              <p className="mt-2 text-xs leading-relaxed text-[#B9CEC2]">
                Calm, curated Saint Lucia flight, resort, and excursion planning—built
                for effortless island arrivals.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#E8D7B4]">
                Expanding Across the Caribbean
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {["Barbados", "Jamaica", "Antigua", "Turks & Caicos"].map((island) => (
                  <span
                    key={island}
                    className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs text-[#E5EFE9]"
                  >
                    <Palmtree className="h-3 w-3 text-[#E8D7B4]" />
                    {island} (Soon)
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#E8D7B4]">
                Transparency &amp; Support
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-[#B9CEC2]">
                We partner with trusted booking providers for flights, resorts, and
                tours. Clicking a partner link may earn us a commission at zero extra
                cost to you. Questions?{" "}
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="underline hover:text-white"
                >
                  {siteConfig.contactEmail}
                </a>
              </p>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-[#9BB6A8]">
            © {new Date().getFullYear()} {siteConfig.brandName}. Crafted for Saint Lucia travelers.
          </div>
        </div>
      </footer>
    </>
  );
}
