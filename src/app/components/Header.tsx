import Link from "next/link";
import Image from "next/image";
import Logo from "@/assets/logo.svg";
import { translations } from "../translation";
import { useLocale } from "../context/useLocale";
import { MenuIcon } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";

export default function Header() {
  const { locale, setLocale } = useLocale();

  const updateLang = (checked: boolean) => {
    setLocale(checked ? "en" : "ptBr");
  };

  return (
    <header className="flex justify-center w-full mx-auto pt-6">
      <div className="w-full max-w-[1240px] flex flex-col-reverse">
        <div className="w-full rounded-4xl h-[56px] bg-white flex justify-between items-center px-2">
          <div className="flex justify-start items-center">
            <Image src={Logo} width={46} height={46} alt="Small Logo" />

            <nav className="flex items-center pl-6 gap-6  max-sm:hidden">
              <Link href="#about">
                <span className="cursor-pointer text-secondaryText">
                  {translations[locale].hero.link.aboutUs}
                </span>
              </Link>
              <Link href="#culture">
                <span className="cursor-pointer text-secondaryText">
                  {translations[locale].hero.link.culture}
                </span>
              </Link>
              <Link href="#companie">
                <span className="cursor-pointer text-secondaryText">
                  {translations[locale].hero.link.ourCompanies}
                </span>
              </Link>
            </nav>
          </div>

          <Link
            href="#partiners"
            className="font-normal text-white text-gradientStart px-6 py-2 rounded-full max-sm:hidden"
            style={{
              background: "linear-gradient(270deg, #5BA09C 0%, #6D03F5 100%)",
              boxShadow: "0px 4px 20px 0px #FFFFFF1A",
            }}
          >
            {translations[locale].hero.partnerWithUs}
          </Link>

          <Popover>
            <PopoverTrigger className="text-primaryText me-3 cursor-pointer min-sm:hidden">
              <MenuIcon size={30} />
            </PopoverTrigger>
            <PopoverContent className="h-full" align="end">
              <div className="flex flex-col gap-8 items-start">
                <Link href="#about">
                  <span className="cursor-pointer text-secondaryText">
                    {translations[locale].hero.link.aboutUs}
                  </span>
                </Link>
                <Link href="#culture">
                  <span className="cursor-pointer text-secondaryText">
                    {translations[locale].hero.link.culture}
                  </span>
                </Link>
                <Link href="#companie">
                  <span className="cursor-pointer text-secondaryText">
                    {translations[locale].hero.link.ourCompanies}
                  </span>
                </Link>

              <Link
                href="#partiners"
                className="font-normal text-white text-gradientStart mx-auto px-6 py-2 rounded-full"
                style={{
                  background:
                    "linear-gradient(270deg, #5BA09C 0%, #6D03F5 100%)",
                  boxShadow: "0px 4px 20px 0px #FFFFFF1A",
                }}
              >
                {translations[locale].hero.partnerWithUs}
              </Link>
              </div>
            </PopoverContent>
          </Popover>
        </div>

        <div className="ml-4 flex flex-row items-center justify-end gap-1 pb-6">
          <span className="text-3xl">🇧🇷</span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              defaultChecked={locale === "en"}
              onChange={(e) => updateLang(e.target.checked)}
              className="sr-only peer"
            />
            {/* Switch track */}
            <div className="w-12 h-6 bg-blue-500 rounded-full flex items-center justify-between px-2 peer-checked:bg-blue-500 transition-colors"></div>
            {/* Switch thumb */}
            <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-md transform transition-transform peer-checked:translate-x-6"></div>
          </label>
          <span className="text-3xl ">🇺🇸</span>
        </div>
      </div>
    </header>
  );
}
