"use client";

import React from "react";
import { Bookmark, Palmtree } from "lucide-react";
import { siteConfig } from "@/lib/config";

interface NavbarProps {
  onOpenSaveModal: () => void;
}

export function Navbar({ onOpenSaveModal }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#D5E4DA] bg-[#FFFDF8]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#133B30] text-[#E8D7B4] shadow-sm transition-transform group-hover:scale-105">
            <svg
              viewBox="0 0 28 24"
              fill="none"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path
                d="M2 20L10.5 4.5L15.8 14L19.5 8.5L26 20H2Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="leading-tight">
            <span className="block font-serif text-xl font-semibold tracking-tight text-[#133B30]">
              {siteConfig.brandName}
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#4D645B]">
              {siteConfig.brandTagline}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-[#324D43] md:flex">
          <a href="#planner" className="transition-colors hover:text-[#133B30]">
            Trip Planner
          </a>
          <a href="#stays" className="transition-colors hover:text-[#133B30]">
            Stays
          </a>
          <a href="#experiences" className="transition-colors hover:text-[#133B30]">
            Excursions
          </a>
          <a href="#uvf-guide" className="transition-colors hover:text-[#133B30]">
            UVF Airport Guide
          </a>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5EFE9] px-3 py-1 text-xs font-medium text-[#1F5B48]">
            <Palmtree className="h-3.5 w-3.5" />
            Caribbean Soon
          </span>
        </nav>

        <button
          type="button"
          onClick={onOpenSaveModal}
          className="inline-flex items-center gap-2 rounded-full border border-[#1F5B48]/25 bg-[#E5EFE9] px-4 py-2 text-xs font-semibold text-[#133B30] transition-all hover:bg-[#1F5B48] hover:text-white sm:text-sm"
        >
          <Bookmark className="h-3.5 w-3.5" />
          <span>Save Plan</span>
        </button>
      </div>
    </header>
  );
}
