import Link from "next/link";
import Image from "next/image";
import Logo from "@/assets/logo.svg";

export default function Header() {
  return (
    <header
      className="flex justify-center w-full mx-auto pt-6"
      style={{
        background:
          "linear-gradient(270.09deg, #5BA09C 0.06%, #6696E8 45.18%, #6D03F5 99.91%)",
      }}
    >
      <div className="w-full rounded-4xl max-w-[1240px] h-[56px] bg-white flex justify-between items-center px-2">
        <div className="flex justify-start items-center">
          <Image src={Logo} width={46} height={46} alt="Small Logo" />

          <nav className="flex items-center pl-6 gap-6">
            <Link href="#about">
              <span className="cursor-pointer text-secondaryText">
                About Us
              </span>
            </Link>
            <Link href="#culture">
              <span className="cursor-pointer text-secondaryText">Culture</span>
            </Link>
            <Link href="#companie">
              <span className="cursor-pointer text-secondaryText">
                Our Companies
              </span>
            </Link>
          </nav>
        </div>

        <Link
          href="#partiners"
          className="font-normal text-white text-gradientStart px-6 py-2 rounded-full"
          style={{
            background: "linear-gradient(270deg, #5BA09C 0%, #6D03F5 100%)",
            boxShadow: "0px 4px 20px 0px #FFFFFF1A",
          }}
        >
          Partner With Us
        </Link>
      </div>
    </header>
  );
}
