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
const perks = [
  {
    title: "Ganhos recorrentes escaláveis",
    description:
      "Monetize sua influência com comissões atrativas e que crescem junto com seu desempenho.",
    icon: FlashyIcon,
  },
  {
    title: "Parceria com marcas sólidas.",
    description:
      "Associe sua imagem a empresas do Grupo Wite, referência em soluções digitais de alto impacto.",
    icon: LogoGradientIcon,
  },
  {
    title: "Suporte e materiais prontos",
    description:
      "Tenha acesso a kits de marketing, acompanhamento dedicado e estratégias para aumentar seus resultados.",
    icon: SmileyShineIcon,
  },
];

const labelStyle = "block mb-2 font-medium text-white";
const inputStyle =
  "w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#01AEA4] focus:outline-none text-gray-800 bg-white";

export default function Partners() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement | null>(null);
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<null | { ok: boolean; msg: string }>(
    null
  );

  const SERVICE_ID = process.env.NEXT_PUBLIC_SERVICE_ID!;
  const TEMPLATE_ID = process.env.NEXT_PUBLIC_TEMPLATE_ID!;
  const PUBLIC_KEY = process.env.NEXT_PUBLIC_PUBLIC_KEY!;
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
      <div className="max-w-[1240px] mx-auto ">
        <div className="gap-8 text-center mb-16">
          <div className="w-full flex flex-row justify-between items-center flex-wrap gap-8">
            {perks.map((perk) => (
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
        <div className="py-30 flex flex-row" id="partiners">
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
                width={270}
                height={270}
                alt={`Youtube social media icon`}
                className="absolute -top-32 left-5"
              />
            </div>
          </div>

          {/* Right: Text */}
          <div className="flex flex-col justify-center items-center min-w-[604px] h-[540px] bg-white rounded-2xl mt-4">
            <Image
              src={TrendUpIcon}
              width={50}
              height={50}
              alt={`Trend up icon`}
            />
            <p className="text-[52px] font-medium px-10 text-center leading-15 text-tertiaryText pb-6">
              Por que ser um Wite Partner?
            </p>
            <p className="max-w-[414px] pb-6 text-center text-tertiaryText opacity-60">
              Com a Wite Partners, você monetiza sua influência promovendo
              soluções inovadoras em pagamentos, checkout de alta conversão e
              recuperação de vendas com IA.
            </p>
            <button
              className="flex flex-row justify-between items-center w-[276px] px-6 py-3.5 rounded-full text-base font-semibold text-center"
              style={{
                background: "linear-gradient(270deg, #5BA09C 0%, #6D03F5 100%)",
                boxShadow: "0px 4px 20px 0px #FFFFFF1A",
              }}
            >
              <span className="text-white">Começar Agora</span>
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
            <h2 className="text-[64px] font-bold mb-4 text-tertiaryText leading-18">
              👉 Faça parte do Wite Partners
            </h2>
            <p className="text-tertiaryText opacity-60 text-start pr-12">
              Transforme sua influência em resultados! Cadastre-se para se
              tornar parceiro oficial e tenha acesso a benefícios exclusivos,
              suporte dedicado e oportunidades reais de crescimento junto ao
              grupo Wite.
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
                Nome
              </label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Seu nome"
                className={inputStyle}
              />
            </div>
            <div>
              <label htmlFor="ddd" className={labelStyle}>
                DDD - Número de telefone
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
                E-mail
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
                Nome de usúario nas redes sociais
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
              {sending ? "Enviando..." : "Enviar Formulário"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
