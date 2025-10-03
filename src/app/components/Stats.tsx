import { useLocale } from "../context/useLocale";
import { translations } from "../translation";

const cardContainerStyle =
  "w-[390px] h-[239px] bg-white gap-10 rounded-lg shadow flex flex-col justify-center items-center border-1 border-[#E3EAF7]";

const gradientTextStyle =
  "flex items-start text-5xl font-bold bg-gradient-to-r from-[#6D03F5] to-[#5BA09C] bg-clip-text text-transparent";

const smallIndex = "pl-1.5 text-[32px]";

export default function Stats() {
  const { locale } = useLocale();
  return (
    <section className="py-30 px-4 bg-[#FAFAFA]">
      <div className="max-w-[1240px] mx-auto">
        <div className="w-full flex flex-row justify-center items-center flex-wrap gap-6 text-center">
          <div className={cardContainerStyle}>
            <h3 className={gradientTextStyle}>
              +$200 <span className={smallIndex}>M</span>
            </h3>
            <p className="text-[18px] bg-[linear-gradient(90deg,#6D03F5_0%,#5BA09C_100%)] bg-clip-text text-transparent">
              {translations[locale].stats.billed}
            </p>
          </div>
          <div
            className={cardContainerStyle}
            style={{
              background: "linear-gradient(90deg, #6D03F5 0%, #5BA09C 100%)",
              border: "none",
            }}
          >
            <h3 className="flex items-start text-5xl font-bold text-white text-">
              +15 <span className={smallIndex}>K</span>
            </h3>
            <p className="text-[18px]  text-[#FFFFFFCC]">
              {translations[locale].stats.activeUsers}
            </p>
          </div>
          <div className={cardContainerStyle}>
            <h3 className={gradientTextStyle}>
              50 <span className={smallIndex}>M</span>
            </h3>
            <p className="text-[18px] bg-[linear-gradient(90deg,#6D03F5_0%,#5BA09C_100%)] bg-clip-text text-transparent">
              {translations[locale].stats.transactions}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
