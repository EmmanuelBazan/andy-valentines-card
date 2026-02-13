"use client";

import Image from "next/image";
import { useEffect } from "react";
import confetti from "canvas-confetti";
import FloatingHearts from "../components/FloatingHearts";

export default function SuccessPage() {
  useEffect(() => {
    const fire = (opts: confetti.Options) => {
      confetti({
        ...opts,
        disableForReducedMotion: true,
      });
    };

    // Initial burst
    fire({
      particleCount: 100,
      spread: 80,
      origin: { x: 0.5, y: 0.6 },
      colors: ["#ec4899", "#f43f5e", "#fb7185", "#fda4af", "#ffffff"],
    });

    // Side bursts
    setTimeout(() => {
      fire({
        particleCount: 50,
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.7 },
        colors: ["#ec4899", "#f43f5e", "#fb7185"],
      });
      fire({
        particleCount: 50,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.7 },
        colors: ["#ec4899", "#f43f5e", "#fb7185"],
      });
    }, 500);

    // Continuous confetti
    const interval = setInterval(() => {
      fire({
        particleCount: 20,
        spread: 100,
        origin: { x: Math.random(), y: Math.random() * 0.3 },
        colors: ["#ec4899", "#f43f5e", "#fb7185", "#fda4af"],
      });
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-10 relative">
      <FloatingHearts />

      <div className="relative z-10 flex flex-col items-center gap-8 max-w-sm w-full">
        <div className="animate-fade-in-up rounded-2xl overflow-hidden image-glow">
          <Image
            src="/images/baby-monkey.jpeg"
            alt="Monito tierno"
            width={320}
            height={320}
            className="rounded-2xl object-cover"
            priority
          />
        </div>

        <div className="animate-fade-in-up-delay text-center">
          <p className="text-2xl md:text-3xl text-pink-100 font-bold leading-relaxed">
            ¡SABÍA QUE DIRÍAS QUE SÍ!
          </p>
          <p className="text-lg md:text-xl text-pink-200 font-medium mt-3">
            Aceptalo, te fascino! &#10084;&#65039;
          </p>
        </div>

        <div className="animate-fade-in-up-delay-2 text-4xl">
          &#128149; &#128152; &#128157;
        </div>
      </div>
    </main>
  );
}
