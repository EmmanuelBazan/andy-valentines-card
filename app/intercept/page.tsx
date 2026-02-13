"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import FloatingHearts from "../components/FloatingHearts";

export default function InterceptPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-10 relative">
      <FloatingHearts />

      <div className="relative z-10 flex flex-col items-center gap-8 max-w-sm w-full">
        <div className="animate-fade-in-up rounded-2xl overflow-hidden image-glow">
          <Image
            src="/images/dog-accept.jpeg"
            alt="Perrito elegante"
            width={320}
            height={320}
            className="rounded-2xl object-cover"
            priority
          />
        </div>

        <p className="animate-fade-in-up-delay text-xl md:text-2xl text-center text-pink-100 font-semibold leading-relaxed">
          Aceptalo, te fascino. Inténtalo de nuevo, pero esta vez con el botón
          correcto.
        </p>

        <button
          onClick={() => router.push("/question")}
          className="animate-bounce-subtle bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold text-lg px-8 py-4 rounded-full shadow-lg hover:from-pink-600 hover:to-rose-600 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
        >
          Otro intento por sonsis
        </button>
      </div>
    </main>
  );
}
