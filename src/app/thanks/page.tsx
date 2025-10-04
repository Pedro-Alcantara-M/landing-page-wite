import {ArrowRight} from 'lucide-react'
import Link from 'next/link';

export default function ThanksPage() {
  return (
    <main className="flex flex-col justify-center items-center h-screen w-screen bg-[linear-gradient(180deg,#000000_0%,#1C1C1C_100%)]">
      <h1 className="text-white text-center text-[64px] font-bold max-w-[650px] leading-20 max-sm:text-5xl">
        Obrigado por ter enviado o formulário
      </h1>
      <p className="text-white text-xl text-center max-w-[650px] pt-4">
        Em breve um de nossos consultores irá entrar em contato via WhatsApp!
      </p>

      <Link href="/" className="flex bg-white rounded-4xl py-4 px-8  gap-2 mt-10 cursor-pointer">
        Voltar a página inicial <ArrowRight />
      </Link>
    </main>
  );
}
