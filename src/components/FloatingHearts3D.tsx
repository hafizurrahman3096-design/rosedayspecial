import { useEffect, useRef } from "react";

const HEART_EMOJIS = ["❤️", "💖", "💕", "💗", "💓", "🌹", "💘"];

const FloatingHearts3D = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const createHeart = () => {
      const heart = document.createElement("span");
      heart.className = "heart-3d";
      heart.textContent = HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)];

      const size = Math.random() * 20 + 14;
      heart.style.fontSize = `${size}px`;
      heart.style.left = `${Math.random() * 100}vw`;
      heart.style.animationDuration = `${Math.random() * 4 + 5}s`;
      heart.style.animationDelay = `${Math.random() * 0.5}s`;

      // 3D perspective rotation
      const rotateX = Math.random() * 360;
      const rotateY = Math.random() * 360;
      heart.style.setProperty("--start-rotateX", `${rotateX}deg`);
      heart.style.setProperty("--start-rotateY", `${rotateY}deg`);

      container.appendChild(heart);

      heart.addEventListener("animationend", () => {
        heart.remove();
      });
    };

    // Create initial batch
    for (let i = 0; i < 8; i++) {
      setTimeout(createHeart, i * 200);
    }

    const interval = setInterval(createHeart, 400);

    return () => {
      clearInterval(interval);
      if (container) {
        container.innerHTML = "";
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ perspective: "800px", zIndex: 1 }}
    />
  );
};

export default FloatingHearts3D;
