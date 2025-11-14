"use client";

import { motion } from "motion/react";
import { RotateCw } from "lucide-react";
import { useState, useEffect, useCallback } from "react";

export interface CardData {
  title: string;
  date: string;
  amount: string;
  type: string;
  currency: string;
}

const CARD_OFFSET = 20;
const SCALE_OFFSET = 0.06;
const AUTO_CAROUSEL_DELAY = 3000; // 3 seconds

const sampleCards: CardData[] = [
  {
    title: "Business Loan",
    date: "Jun 15, 2025",
    amount: "$1,000,000.00",
    type: "Revolving",
    currency: "USD",
  },
  {
    title: "Equipment Finance",
    date: "Jul 20, 2025",
    amount: "$500,000.00",
    type: "Term Loan",
    currency: "USD",
  },
  {
    title: "Working Capital",
    date: "Aug 10, 2025",
    amount: "$750,000.00",
    type: "Line of Credit",
    currency: "USD",
  },
  {
    title: "Real Estate Loan",
    date: "Sep 05, 2025",
    amount: "$2,500,000.00",
    type: "Fixed Rate",
    currency: "USD",
  },
];

export default function CardStack() {
  const [cards, setCards] = useState(sampleCards);
  const [isAnimating, setIsAnimating] = useState(false);
  const [exitingCard, setExitingCard] = useState<string | null>(null);
  const [justAddedCard, setJustAddedCard] = useState<string | null>(null);

  const cycleCard = useCallback(() => {
    setIsAnimating(true);
    // Mark the current top card as exiting
    setExitingCard(cards[0].title);

    // Cycle the cards early so other cards can start moving smoothly
    setTimeout(() => {
      setCards((prev) => {
        const newCards = [...prev];
        const removed = newCards.shift();
        if (removed) {
          newCards.push(removed);
          setJustAddedCard(removed.title); // Track the card that was just added to back
        }
        return newCards;
      });
    }, 400); // Move cards halfway through the exit animation

    // Clear exiting state after animation completes
    setTimeout(() => {
      setExitingCard(null);
      setJustAddedCard(null);
      setIsAnimating(false);
    }, 1000);
  }, [cards]);

  // Auto-carousel effect
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isAnimating) {
        cycleCard();
      }
    }, AUTO_CAROUSEL_DELAY);

    return () => clearInterval(interval);
  }, [isAnimating, cycleCard]);

  return (
    <div className="relative w-[450px] h-[280px] perspective-1000">
      {cards.map((card, index) => {
        const isExiting = exitingCard === card.title;
        const isJustAdded = justAddedCard === card.title;
        const offset = index * CARD_OFFSET;
        const scale = 1 - index * SCALE_OFFSET;

        return (
          <motion.div
            key={card.title}
            layout={!isJustAdded}
            className="absolute w-full h-full"
            style={{
              zIndex: isExiting ? cards.length + 1 : cards.length - index,
            }}
            animate={
              isJustAdded
                ? false
                : {
                    scale: isExiting ? 1.2 : scale,
                    y: isExiting ? 0 : offset,
                    z: isExiting ? 100 : -index * 20,
                    opacity: isExiting ? 0 : index < 4 ? 1 : 0,
                  }
            }
            transition={{
              scale: { duration: 0.8, ease: "easeOut" },
              z: { duration: 0.8, ease: "easeOut" },
              opacity: {
                duration: 0.3,
                ease: "easeIn",
                delay: 0,
              },
              y: {
                type: "spring",
                stiffness: 300,
                damping: 30,
                mass: 0.8,
              },
              layout: { duration: 0.6, ease: "easeInOut" },
            }}
          >
            <Card data={card} />
          </motion.div>
        );
      })}
    </div>
  );
}

function Card({ data }: { data: CardData }) {
  return (
    <div className="relative w-full h-full rounded-3xl bg-linear-to-br from-slate-300 to-slate-400 p-8 shadow-2xl overflow-hidden">
      {/* Calming gradient overlay */}
      <div className="absolute inset-0 bg-linear-to-br from-blue-200/30 via-purple-200/20 to-pink-200/30 opacity-60" />

      {/* Smooth animated gradient */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background: `
            radial-gradient(circle at 20% 50%, rgba(139, 92, 246, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 80% 50%, rgba(236, 72, 153, 0.12) 0%, transparent 50%),
            radial-gradient(circle at 50% 100%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)
          `,
        }}
      />

      {/* Dot pattern overlay */}
      <div
        className="absolute right-0 top-0 bottom-0 w-1/2 opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(0,0,0,0.15) 1px, transparent 1px)`,
          backgroundSize: "12px 12px",
        }}
      />

      {/* Header */}
      <div className="flex justify-between items-start mb-12 relative z-10">
        <h2 className="text-2xl font-medium text-slate-700">{data.title}</h2>
        <div className="bg-white/40 backdrop-blur-sm px-4 py-2 rounded-xl">
          <p className="text-slate-600 font-medium">{data.date}</p>
        </div>
      </div>

      {/* Amount */}
      <div className="mb-12 relative z-10">
        <p className="text-5xl font-bold text-slate-900">{data.amount}</p>
      </div>

      {/* Footer */}
      <div className="flex items-center gap-6 relative z-10">
        <div className="flex items-center gap-2 bg-white/40 backdrop-blur-sm px-4 py-2 rounded-xl">
          <RotateCw className="w-4 h-4 text-slate-600" />
          <span className="text-slate-700 font-medium">{data.type}</span>
        </div>
        <div className="text-slate-700 font-semibold text-lg">
          {data.currency}
        </div>
      </div>
    </div>
  );
}
