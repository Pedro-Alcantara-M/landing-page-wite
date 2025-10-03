"use client";

import Image from "next/image";
import FlashyIcon from "@/assets/flashy.svg";
import LogoGradientIcon from "@/assets/logo-gradient.svg";
import SmileyShineIcon from "@/assets/smiley-shine.svg";
import PartnersMedia from "@/assets/partners-media.svg";
import YoutubeIcon from "@/assets/youtube-modern.svg";
import TrendUpIcon from "@/assets/trend-up.svg";
import ArrowGradientIcon from "@/assets/arrow-gradient.svg";

import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { useRouter } from "next/navigation";
import { translations } from "../translation";
import { useLocale } from "../context/useLocale";

const perkIcons = [FlashyIcon, LogoGradientIcon, SmileyShineIcon];

const labelStyle = "block mb-2 font-medium text-white";
const inputStyle =
  "w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#01AEA4] focus:outline-none text-gray-800 bg-white";

const SERVICE_ID = process.env.NEXT_PUBLIC_SERVICE_ID!;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_TEMPLATE_ID!;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_PUBLIC_KEY!;

function removeEmojis(text: string): string {
  return text.replace(
    /([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDD00-\uDFFF])/g,
    ""
  ).trim();
}

export default function Partners() {
  const { locale } = useLocale();
  const router = useRouter();
  const formRef = useRef<HTMLFormElement | null>(null);
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<null | { ok: boolean; msg: string }>(
    null
  );

  const { perks } = translations[locale].partners;

  const perksValues = perks.map((item, index) => ({
    ...item,
    icon: perkIcons[index],
  }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formRef.current) return;

    setResult(null);
    setSending(true);

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, {
        publicKey: PUBLIC_KEY,
      });

      formRef.current.reset();
      router.push("/obrigado");
    } catch (err) {
      console.error(err);
      setResult({ ok: false, msg: "Falha ao enviar. Tente novamente." });
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="w-full py-30 bg-[#FAFAFA]">
      <div className="max-w-[1240px] mx-auto px-4">
        <div className="gap-8 text-center mb-16">
          <div className="w-full flex flex-row justify-center items-center flex-wrap gap-8 pt-4">
            {perksValues.map((perk) => (
              <div
                key={perk.title}
                className="max-w-[380px] flex flex-row items-center gap-8"
              >
                <div className="">
                  <Image
                    src={perk.icon}
                    width={160}
                    height={160}
                    alt={`${perk.icon} icon`}
                  />
                </div>
                <div>
                  <h3 className="font-medium text-lg text-tertiaryText text-start">
                    {perk.title}
                  </h3>
                  <p className="text-tertiaryText opacity-60 text-sm text-start">
                    {perk.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Partner Section */}
        <div className="py-30 flex flex-row max-xl:flex-col" id="partiners">
          {/* Left: Social Media Icons */}
          <div className="flex items-center justify-center">
            <div className="relative flex flex-col gap-6 items-center">
              <Image
                src={PartnersMedia}
                width={1410}
                height={1410}
                alt={`Partners social media icon`}
              />

              <Image
                src={YoutubeIcon}
                alt={`Youtube social media icon`}
                className="absolute -top-32 left-5 w-[270px] h-[270px] max-sm::w-[150px] max-sm:h-[150px] max-sm:-top-15 max-sm:-left-10"
              />
            </div>
          </div>

          {/* Right: Text */}
          <div className="flex flex-col justify-center items-center min-w-[604px] min-h-[540px] bg-white rounded-2xl mt-4 max-xl:mx-12 max-md:mx-0 max-md:min-w-[280px]">
            <Image
              src={TrendUpIcon}
              width={50}
              height={50}
              alt={`Trend up icon`}
            />
            <p className="text-[52px] font-medium px-10 text-center leading-15 text-tertiaryText pb-6 max-md:text-4xl">
              {translations[locale].partners.title}
            </p>
            <p className="max-w-[414px] pb-6 text-center text-tertiaryText opacity-60 max-md:max-w-[310px]">
              {translations[locale].partners.description}
            </p>
            <button
              className="flex flex-row justify-between items-center w-[276px] px-6 py-3.5 rounded-full text-base font-semibold text-center max-md:w-[240px]"
              style={{
                background: "linear-gradient(270deg, #5BA09C 0%, #6D03F5 100%)",
                boxShadow: "0px 4px 20px 0px #FFFFFF1A",
              }}
            >
              <span className="text-white">
                {translations[locale].partners.cta}
              </span>
              <Image
                src={ArrowGradientIcon}
                alt="Arrow right icon"
                width={60}
                height={40}
                className="py-2.5 px-6 rounded-ful bg-white rounded-2xl"
              />
            </button>
          </div>
        </div>

        {/* Join Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Left: Text */}
          <div>
            <h2 className="text-[64px] font-bold mb-4 text-tertiaryText leading-18 max-sm:hidden">
              {translations[locale].partners.join.title}
            </h2>
             <h2 className="text-[64px] font-bold mb-4 text-tertiaryText leading-18 max-sm:text-5xl max-sm:text-center min-sm:hidden">
              {removeEmojis(translations[locale].partners.join.title)}
            </h2>
            <p className="text-tertiaryText opacity-60 text-start pr-12 max-sm:text-center">
              {translations[locale].partners.join.description}
            </p>
          </div>

          {/* Right: Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="bg-gradient-to-b from-[#6D03F5] to-[#5BA09C] p-8 rounded-2xl shadow-lg space-y-4 text-white"
          >
            <div>
              <label htmlFor="name" className={labelStyle}>
                {translations[locale].partners.join.form.name.label}
              </label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder={
                  translations[locale].partners.join.form.name.placeholder
                }
                className={inputStyle}
              />
            </div>
            <div>
              <label htmlFor="ddd" className={labelStyle}>
                {translations[locale].partners.join.form.phone}
              </label>
              <input
                id="ddd"
                type="text"
                name="ddd"
                placeholder="(00) 00000-0000"
                className={inputStyle}
              />
            </div>
            <div>
              <label htmlFor="email" className={labelStyle}>
                {translations[locale].partners.join.form.email}
              </label>
              <input
                id="email"
                type="text"
                name="email"
                placeholder="E-mail"
                className={inputStyle}
              />
            </div>

            <div>
              <label htmlFor="socialname" className={labelStyle}>
                {translations[locale].partners.join.form.social}
              </label>
              <input
                id="socialname"
                type="text"
                name="socialname"
                placeholder="@username"
                className={inputStyle}
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="w-full cursor-pointer bg-white text-[#01AEA4] font-semibold px-4 py-3 my-5 rounded-xl hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {sending
                ? translations[locale].partners.join.form.sending
                : translations[locale].partners.join.form.submit}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
