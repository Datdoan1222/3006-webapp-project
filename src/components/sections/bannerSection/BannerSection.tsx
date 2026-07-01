"use client";

import Image from "next/image";
import { useState } from "react";
import BannerImage from "@/assets/images/warehouse_hero.png";
import { useTranslations } from "next-intl";
import { FadeUp } from "@/components/ui/FadeUp";
import Marquee from "@/components/ui/Marquee";
interface BannerSectionProps {}

const STAT_KEYS = ["properties", "customers", "experience"] as const;
const TAB_KEYS = ["buy", "rent"] as const;

export default function BannerSection({}: BannerSectionProps) {
  const [activeTab, setActiveTab] = useState<(typeof TAB_KEYS)[number]>(
    TAB_KEYS[0],
  );
  const [query, setQuery] = useState("");
  const t = useTranslations("bannerSection");
  return (
    <>
      <section className="relative isolate flex min-h-185 items-center overflow-hidden sm:min-h-192.5 md:min-h-207.5 lg:min-h-227.5">
        {/* Background image, làm mờ + phủ màu primary */}
        <div className="absolute inset-0 -z-10">
          <Image
            src={BannerImage}
            alt=""
            fill
            priority
            className="object-cover blur-[2px] scale-105"
          />
          <div className="absolute inset-0 bg-primary/70" />
        </div>

        <div className="mx-auto flex max-w-6xl flex-col items-center px-4 sm:px-6 lg:px-8">
          {/* Badge phía trên title */}
          <FadeUp delay={0.1}>
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/70 bg-orange-500/20 px-4 py-1.5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange-600" />
              <span className="text-xs font-semibold tracking-wide text-orange-600 sm:text-sm">
                {t("badge")}
              </span>
            </div>
          </FadeUp>

          {/* Title */}
          <FadeUp delay={0.1}>
            <h1 className="mt-5 max-w-4xl text-balance text-center text-3xl font-bold leading-tight text-white sm:mt-6 sm:text-4xl md:text-5xl lg:text-6xl">
              {t("title")}
            </h1>

            {/* Description */}
            <p className="mt-4 max-w-4xl lg:px-40 font-medium text-balance leading-relaxed text-center text-sm text-mauve-300 sm:mt-5 sm:text-base">
              {t("description")}
            </p>
          </FadeUp>

          {/* Stats */}
          <FadeUp delay={0.1}>
            <div className="mt-10 flex w-fit divide-x divide-white/30 rounded-2xl border-2 border-white/30 bg-white/5 backdrop-blur-sm sm:mt-12">
              {STAT_KEYS.map((key) => (
                <div
                  key={key}
                  className="flex flex-col items-center gap-1 px-6 py-4 sm:px-10 sm:py-5"
                >
                  <span className="text-2xl font-bold text-white sm:text-3xl">
                    {t(`stats.${key}.value`)}
                    <span className="text-2xl font-bold pl-1 text-orange-500 sm:text-3xl">
                      +
                    </span>
                  </span>
                  <span className="text-[11px] font-normal text-white/70 tracking-[0.5px] sm:text-sm">
                    {t(`stats.${key}.label`)}
                  </span>
                </div>
              ))}
            </div>
          </FadeUp>

          {/* Search card: primary mờ, border, đè lên phần dưới */}
          <FadeUp delay={0.1}>
            <div className="relative z-10 mt-10 w-full max-w-3xl lg:w-2xl -mb-32 rounded-2xl border-2 border-white/20 bg-primary/30 shadow-xl backdrop-blur-md sm:-mb-24 sm:mt-12">
              {/* Options nằm ngang */}
              <div className="flex items-center gap-2 border-b border-white/15 p-3 sm:p-4">
                {TAB_KEYS.map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveTab(key)}
                    aria-pressed={activeTab === key}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors sm:px-5 ${
                      activeTab === key
                        ? "bg-white text-primary"
                        : "text-white/80 hover:bg-white/10"
                    }`}
                  >
                    {t(`tabs.${key}`)}
                  </button>
                ))}
              </div>

              {/* Thanh tìm kiếm màu vàng, chữ trắng */}
              <div className="p-3 sm:p-4">
                <div className="flex items-center gap-3 rounded-xl bg-orange-500 px-4 py-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5 shrink-0 text-white/90"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t("search.placeholder")}
                    className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-white/70 outline-none"
                  />
                  <button
                    type="button"
                    className="shrink-0 rounded-lg bg-white px-5 py-2 text-sm font-semibold text-primary transition-colors hover:bg-white/90"
                  >
                    {t("search.button")}
                  </button>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
      <Marquee
        speed={18}
        items={[
          "Warehouse",
          "Industrial Land",
          "Factory",
          "Logistics",
          "For Rent",
        ]}
      />
    </>
  );
}
