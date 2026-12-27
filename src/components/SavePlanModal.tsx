"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Mail, X } from "lucide-react";
import { GeneratedTripPlan } from "@/lib/saint-lucia-data";
import { PlannerFormState } from "./HeroPlannerForm";

interface SavePlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  form: PlannerFormState;
  plan: GeneratedTripPlan;
}

export function SavePlanModal({
  isOpen,
  onClose,
  form,
  plan,
}: SavePlanModalProps) {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("saving");
    setErrorMsg("");

    try {
      const res = await fetch("/api/save-itinerary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          firstName,
          origin: form.origin,
          departDate: form.departDate,
          returnDate: form.returnDate,
          vibe: form.vibe,
          headline: plan.headline,
          resortName: plan.recommendedResort.name,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not save your plan.");
      }
      setStatus("saved");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Unable to save right now."
      );
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#133B30]/55 p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-md rounded-3xl border border-[#D5E4DA] bg-[#FFFDF8] p-6 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close save modal"
          className="absolute right-4 top-4 rounded-full p-1.5 text-[#4D645B] transition-colors hover:bg-[#E5EFE9] hover:text-[#133B30]"
        >
          <X className="h-5 w-5" />
        </button>

        {status === "saved" ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E5EFE9] text-[#1F5B48]">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-serif text-2xl font-semibold text-[#133B30]">
              Your Saint Lucia Plan Is Saved
            </h3>
            <p className="mt-2 text-sm text-[#4D645B]">
              We&apos;ve saved your {form.origin} → UVF itinerary featuring{" "}
              <strong className="text-[#133B30]">
                {plan.recommendedResort.name}
              </strong>{" "}
              and will notify you when flight rates dip.
            </p>
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                onClose();
              }}
              className="mt-6 rounded-full bg-[#133B30] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1F5B48]"
            >
              Back to Itinerary
            </button>
          </div>
        ) : (
          <>
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E5EFE9] text-[#1F5B48]">
              <Mail className="h-5 w-5" />
            </div>
            <h3 className="mt-3 font-serif text-2xl font-semibold text-[#133B30]">
              Save &amp; Email Your Trip Plan
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#4D645B] sm:text-sm">
              Keep your custom {plan.nights}-night itinerary, resort links, and{" "}
              {form.origin} → UVF fare-drop reminders in one place.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <div>
                <label
                  htmlFor="save-name"
                  className="block text-xs font-semibold text-[#133B30]"
                >
                  First Name (optional)
                </label>
                <input
                  id="save-name"
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Alex"
                  className="mt-1 w-full rounded-xl border border-[#D5E4DA] bg-[#F7F5EE] px-3.5 py-2.5 text-sm text-[#13251F] outline-none focus:border-[#1F5B48]"
                />
              </div>

              <div>
                <label
                  htmlFor="save-email"
                  className="block text-xs font-semibold text-[#133B30]"
                >
                  Email Address
                </label>
                <input
                  id="save-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1 w-full rounded-xl border border-[#D5E4DA] bg-[#F7F5EE] px-3.5 py-2.5 text-sm text-[#13251F] outline-none focus:border-[#1F5B48]"
                />
              </div>

              {status === "error" && (
                <p className="text-xs font-medium text-red-700">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={status === "saving"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1F5B48] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#133B30] disabled:opacity-70"
              >
                {status === "saving" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Saving Plan...</span>
                  </>
                ) : (
                  <span>Send My Itinerary</span>
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
