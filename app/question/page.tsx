"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useCallback } from "react";
import FloatingHearts from "../components/FloatingHearts";

const questions = [
  "¿Quieres ser mi San Valentín?",
  "¿Estás segura?",
  "¿Me sigues amando?",
  "Te doy otra oportunidad...",
  "Piénsalo bien 🤔",
  "¿De verdad vas a decir que no?",
  "El botón de SÍ está ahí esperándote...",
  "Última oportunidad...",
  "Está bien, pero el SÍ sigue siendo mejor 😏",
  "Ya sé que vas a decir que sí...",
];

export default function QuestionPage() {
  const router = useRouter();
  const [questionIndex, setQuestionIndex] = useState(0);
  const [noClicks, setNoClicks] = useState(0);
  const [shaking, setShaking] = useState(false);

  const yesScale = 1 + noClicks * 0.2;
  const noScale = Math.max(0.3, 1 - noClicks * 0.15);

  const handleNo = useCallback(() => {
    setShaking(true);
    setTimeout(() => setShaking(false), 400);

    const nextClicks = noClicks + 1;
    setNoClicks(nextClicks);

    const nextIndex = Math.min(questionIndex + 1, questions.length - 1);
    setQuestionIndex(nextIndex);

    // After exhausting all questions, send to intercept
    if (nextClicks >= questions.length) {
      router.push("/intercept");
    }
  }, [noClicks, questionIndex, router]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-10 relative">
      <FloatingHearts />

      <div className="relative z-10 flex flex-col items-center gap-6 max-w-sm w-full">
        {/* Image */}
        <div className="animate-fade-in-up rounded-2xl overflow-hidden image-glow">
          <Image
            src="/images/monkeys-glowing.jpeg"
            alt="Monitos brillantes"
            width={300}
            height={300}
            className="rounded-2xl object-cover"
            priority
          />
        </div>

        {/* Question */}
        <p
          className={`text-xl md:text-2xl text-center text-pink-100 font-bold leading-relaxed transition-all duration-300 ${
            shaking ? "animate-shake" : ""
          }`}
        >
          {questions[questionIndex]}
        </p>

        {/* Buttons */}
        <div className="flex items-center justify-center gap-4 w-full flex-wrap">
          <button
            onClick={() => router.push("/success")}
            className="btn-yes bg-gradient-to-r from-green-400 to-emerald-500 text-white font-bold rounded-full shadow-lg hover:from-green-500 hover:to-emerald-600 active:scale-95 transition-all duration-300 cursor-pointer"
            style={{
              transform: `scale(${yesScale})`,
              padding: `${12 + noClicks * 2}px ${24 + noClicks * 4}px`,
              fontSize: `${16 + noClicks * 1.5}px`,
            }}
          >
            SÍ
          </button>

          <button
            onClick={handleNo}
            className="bg-gradient-to-r from-red-400 to-red-500 text-white font-bold rounded-full shadow-lg hover:from-red-500 hover:to-red-600 active:scale-95 transition-all duration-300 cursor-pointer"
            style={{
              transform: `scale(${noScale})`,
              padding: "10px 20px",
              fontSize: `${Math.max(10, 16 - noClicks)}px`,
            }}
          >
            NO
          </button>
        </div>
      </div>
    </main>
  );
}
