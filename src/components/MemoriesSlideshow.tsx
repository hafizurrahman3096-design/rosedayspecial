import { useState, useEffect } from "react";
import memory1 from "@/assets/memory-1.jpg";
import memory2 from "@/assets/memory-2.jpg";
import memory3 from "@/assets/memory-3.jpg";

const memories = [
  { src: memory1, caption: "My heart is yours, forever 💞" },
  { src: memory2, caption: "You are my rose in a garden of thorns 🌹" },
  { src: memory3, caption: "Every love story is beautiful, but ours is my favorite 🌹" },
];

const MemoriesSlideshow = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % memories.length);
        setIsTransitioning(false);
      }, 500);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  const current = memories[currentIndex];

  return (
    <div
      className="flex flex-col items-center gap-6 mt-8"
      style={{ animation: "fade-section-in 1s ease-out forwards" }}
    >
      <h2 className="font-romantic text-4xl sm:text-5xl text-gold">
        Our Beautiful Memories 💞
      </h2>

      {/* Photo container */}
      <div className="relative">
        <div
          className="w-72 h-72 sm:w-96 sm:h-96 rounded-2xl overflow-hidden border-2 border-rose-deep/30"
          style={{
            animation: "soft-glow 3s ease-in-out infinite",
            transition: "all 0.5s ease",
          }}
        >
          <img
            src={current.src}
            alt={current.caption}
            className="w-full h-full object-cover transition-all duration-500"
            style={{
              opacity: isTransitioning ? 0 : 1,
              transform: isTransitioning ? "scale(1.1)" : "scale(1)",
            }}
          />
        </div>
      </div>

      {/* Caption */}
      <p
        className="font-elegant text-xl sm:text-2xl text-secondary-foreground italic text-center max-w-md transition-opacity duration-500"
        style={{ opacity: isTransitioning ? 0 : 1 }}
      >
        {current.caption}
      </p>

      {/* Dots indicator */}
      <div className="flex gap-3">
        {memories.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setIsTransitioning(true);
              setTimeout(() => {
                setCurrentIndex(i);
                setIsTransitioning(false);
              }, 300);
            }}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              i === currentIndex
                ? "bg-primary scale-125 shadow-[0_0_10px_hsl(var(--rose)/0.6)]"
                : "bg-muted hover:bg-muted-foreground"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default MemoriesSlideshow;
