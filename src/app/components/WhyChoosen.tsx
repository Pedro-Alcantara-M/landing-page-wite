import RocketSVG from "@/assets/rocket.svg";
import EcosystemIcon from "@/assets/ecosystem.svg";
import GrowthIcon from "@/assets/growth.svg";
import InnovationIcon from "@/assets/innovation.svg";
import SecurityIcon from "@/assets/security.svg";
import ArrowGradientIcon from "@/assets/arrow-gradient.svg";
import ChartIcon from "@/assets/chart.svg";
import Image from "next/image";
import { translations } from "../translation";
import { useLocale } from "../context/useLocale";

const icons = [InnovationIcon, SecurityIcon, EcosystemIcon, GrowthIcon];

export default function WhyChoose() {
  const { locale } = useLocale();

  const features = translations[locale].whyChoose.items.map((item, index) => ({
    title: item.title,
    icon: icons[index],
    desc: item.description,
  }));
  return (
    <section className="py-30  bg-[#FAFAFA] pb-30" id="companie">
      <div className="max-w-[1240px] px-4 mx-auto flex flex-row max-xl:flex-col">
        <div className="flex flex-col flex-1">
          <h2 className="text-5xl font-semibold mb-6 text-primaryText">
            {translations[locale].whyChoose.title}
          </h2>
          <p
            className="mb-10 max-w-3xl text-[18px] text-primaryText"
            dangerouslySetInnerHTML={{
              __html: translations[locale].whyChoose.subTitle,
            }}
          />

          <div className="flex flex-col pt-10 gap-23">
            {features.map((f) => (
              <div
                key={f.title}
                className="flex justify-between items-center space-x-3 max-sm:flex-col"
              >
                <div className="flex flex-row items-center gap-4">
                  <Image
                    src={f.icon}
                    width={42}
                    height={42}
                    alt={f.title}
                    className="text-primaryText"
                  />
                  <p className="text-lg text-primaryText font-semibold">
                    {f.title}
                  </p>
                </div>
                <span
                  className="text-base text-primaryText opacity-60 text-end max-sm:hidden"
                  dangerouslySetInnerHTML={{ __html: f.desc }}
                />

                <span className="pt-4 text-base text-primaryText opacity-60 text-center min-sm:hidden">
                  {f.desc.replace(/<[^>]*>/g, "")}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="pl-6 rounded-xl text-white flex flex-col  flex-wrap gap-6 max-xl:flex-row max-xl:items-center max-xl: justify-center max-xl:mt-30">
          <div
            className="relative rounded-3xl w-[340px] h-[340px]"
            style={{
              background: "linear-gradient(180deg, #6D03F5 0%, #5BA09C 100%)",
            }}
          >
            <div className="absolute -top-16.5 -left-6 w-[600px] h-[600px]">
              <Image
                src={RocketSVG}
                alt="Rocket icon"
                style={{
                  width: "422px",
                  height: "412px",
                }}
              />
            </div>
          </div>
          <div className="py-6 px-8 rounded-3xl bg-[#6D03F508] w-[340px]">
            <Image src={ChartIcon} alt="Chart icon" width={35} height={40} />

            <p className="text-[32px] text-primaryText font-medium mb-2 leading-tight pt-3 pb-2">
              {translations[locale].whyChoose.readyToScale}
            </p>
            <p className="mb-4 text-primaryText opacity-60 text-base">
              {translations[locale].whyChoose.takeYourBusiness}
            </p>

            <button
              className="flex flex-row justify-between items-center w-[276px] px-6 py-3.5 rounded-full text-base font-semibold text-center text-white"
              style={{
                background: "linear-gradient(270deg, #5BA09C 0%, #6D03F5 100%)",
                boxShadow: "0px 4px 20px 0px #FFFFFF1A",
              }}
            >
              {translations[locale].whyChoose.cta}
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
      </div>
    </section>
  );
}
