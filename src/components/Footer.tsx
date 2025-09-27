import Image from "next/image";
import LogoExtendedIcon from "@/assets/logo-extended.svg";
import InstagramIcon from "@/assets/instagram.svg";
import GooglePlayIcon from "@/assets/google-play.svg";
import AppleIcon from "@/assets/apple.svg";

export default function Footer() {
  return (
    <footer
      className="text-white py-25"
      style={{
        background:
          "linear-gradient(90deg, #6D03F5 0%, #6696E8 53.85%, #5BA09C 100%)",
      }}
    >
      <div className="max-w-[1240px] flex flex-row justify-between mx-auto pb-13 gap-6">
        <div className="flex flex-row gap-26">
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
          <div>
            <h4 className="font-bold mb-2">Página Inicial</h4>
            <ul className="space-y-4 pt-4 text-sm">
              <li className="cursor-pointer">API</li>
              <li className="cursor-pointer">Compliance</li>
              <li className="cursor-pointer">Tecnologia PIX</li>
              <li className="cursor-pointer">Funcionalidades</li>
              <li className="cursor-pointer">Aplicativo</li>
              <li className="cursor-pointer">WiteLabel</li>
            </ul>
          </div>
        </div>
        <div className="w-[248px] self-start bg-[#FFFFFF0A] px-4 py-5 rounded-2xl border-1 border-[#FFFFFF14]">
          <h4 className="font-medium text-base pb-[18px]">
            Baixe nosso aplicativo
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
                <p className="text-xs font-regular">Disponível em</p>
                <span className="font-semibold">Google Play</span>
              </div>
            </div>
            <div className="cursor-pointer flex flex-row justify-start py-3.5 pl-10 pr-[31px] items-center gap-3 rounded-2xl bg-[#FFFFFF14] border-1 border-[#FFFFFF1F]">
              <Image src={AppleIcon} width={22} height={22} alt="Apple Logo" />
              <div>
                <p className="text-xs font-regular">Disponível em</p>
                <span className="font-semibold">App Store</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-[1240px] mx-auto flex flex-row justify-between items-center text-sm py-6 text-white/40 border-t border-white/10">
        <span>
          {`© ${new Date().getFullYear()} WiteTec. Todos direitos reservados`}
        </span>
         <span>
          Política de privacidade
        </span>

        <span>
          Termos de uso
        </span>

      </div>
    </footer>
  );
}
