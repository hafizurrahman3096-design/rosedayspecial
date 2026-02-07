import { useState, useEffect } from "react";
import roseSurprise from "@/assets/rose-surprise.jpg";

interface RoseBloomProps {
  onBloomComplete: () => void;
}

const RoseBloom = ({ onBloomComplete }: RoseBloomProps) => {
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    const textTimer = setTimeout(() => setShowText(true), 1200);
    const completeTimer = setTimeout(() => onBloomComplete(), 3000);

    return () => {
      clearTimeout(textTimer);
      clearTimeout(completeTimer);
    };
  }, [onBloomComplete]);

  return (
    <div className="flex flex-col items-center gap-8">
      {/* Rose Image with bloom animation */}
      <div
        className="relative"
        style={{
          animation: "bloom 1.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
        }}
      >
        <div className="relative w-64 h-80 sm:w-72 sm:h-96 rounded-2xl overflow-hidden"
          style={{
            animation: "soft-glow 3s ease-in-out infinite",
          }}
        >
          <img
            src={roseSurprise}
            alt="A beautiful red rose"
            className="w-full h-full object-cover"
          />
          {/* Overlay glow */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
        </div>

        {/* Sparkles around the rose */}
        {[...Array(6)].map((_, i) => (
          <span
            key={i}
            className="absolute text-gold text-lg"
            style={{
              top: `${15 + Math.random() * 70}%`,
              left: `${-10 + Math.random() * 120}%`,
              animation: `sparkle 2s ease-in-out ${i * 0.3 + 0.5}s infinite`,
            }}
          >
            ✨
          </span>
        ))}
      </div>

      {/* Romantic Message */}
      {showText && (
        <div
          className="text-center"
          style={{ animation: "text-reveal 1s ease-out forwards" }}
        >
          <h1 className="font-romantic text-5xl sm:text-7xl text-primary mb-4 animate-heartbeat">
            Happy Rose Day
          </h1>
          <p className="font-romantic text-3xl sm:text-4xl text-rose-glow">
            My Love ❤️🌹
          </p>
        </div>
      )}
    </div>
  );
};

export default RoseBloom;
