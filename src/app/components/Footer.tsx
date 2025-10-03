import Image from "next/image";
import LogoExtendedIcon from "@/assets/logo-extended.svg";
import InstagramIcon from "@/assets/instagram.svg";
import GooglePlayIcon from "@/assets/google-play.svg";
import AppleIcon from "@/assets/apple.svg";
import { translations } from "../translation";
import { useLocale } from "../context/useLocale";

export default function Footer() {
  const { locale } = useLocale();
  const t = translations[locale].footer;

  return (
    <footer
      className="text-white py-25 px-4"
      style={{
        background:
          "linear-gradient(90deg, #6D03F5 0%, #6696E8 53.85%, #5BA09C 100%)",
      }}
    >
      <div className="max-w-[1240px] flex flex-row justify-between mx-auto pb-13 gap-6 max-md:flex-col max-md:items-center">
        <div className="flex flex-row gap-26 max-sm:flex-col ">
          <div>
            <Image
              src={LogoExtendedIcon}
              width={323}
              height={70}
              alt="Extended Logo"
            />

            <Image
              src={InstagramIcon}
              width={44}
              height={44}
              alt="Instagram Logo"
              className="cursor-pointer pt-11"
            />
          </div>
          <div className="flex flex-col  max-sm:items-start max-sm:pl-4">
            <h4 className="font-bold mb-2 max-sm:pb-10">{t.menu.title}</h4>
            <ul className="space-y-4 pt-4 text-sm flex flex-col justify-between">
              {t.menu.links.map((link) => (
                <li key={link} className="cursor-pointer">
                  {link}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="w-[248px] self-start bg-[#FFFFFF0A] px-4 py-5 rounded-2xl border-1 border-[#FFFFFF14] max-md:mx-auto max-md:mt-10 ">
          <h4 className="font-medium text-base pb-[18px]">
            {t.download.title}
          </h4>
          <div className="flex flex-col space-y-2.5">
            <div className="cursor-pointer flex flex-row justify-start py-3.5 pl-10 pr-[31px] items-center gap-3 rounded-2xl bg-[#FFFFFF14] border-1 border-[#FFFFFF1F]">
              <Image
                src={GooglePlayIcon}
                width={22}
                height={22}
                alt="GooglePlay Logo"
              />
              <div>
                <p className="text-xs font-regular">
                  {" "}
                  {t.download.google.available}
                </p>
                <span className="font-semibold">{t.download.google.label}</span>
              </div>
            </div>
            <div className="cursor-pointer flex flex-row justify-start py-3.5 pl-10 pr-[31px] items-center gap-3 rounded-2xl bg-[#FFFFFF14] border-1 border-[#FFFFFF1F]">
              <Image src={AppleIcon} width={22} height={22} alt="Apple Logo" />
              <div>
                <p className="text-xs font-regular">
                  {t.download.apple.available}
                </p>
                <span className="font-semibold">{t.download.apple.label}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-[1240px] mx-auto flex flex-row justify-between items-center text-sm py-6 text-white/40 border-t border-white/10 max-sm:flex-col max-sm:gap-4 max-sm:text-center">
        <span>{t.rights}</span>
          <span>{t.privacy}</span>
          <span>{t.terms}</span>
      </div>
    </footer>
  );
}
