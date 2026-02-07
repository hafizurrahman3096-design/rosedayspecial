import { useState, useCallback } from "react";
import FloatingHearts3D from "@/components/FloatingHearts3D";
import RoseBloom from "@/components/RoseBloom";
import MemoriesSlideshow from "@/components/MemoriesSlideshow";
import SurpriseButton from "@/components/SurpriseButton";

const Index = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showMemories, setShowMemories] = useState(false);
  const [buttonFading, setButtonFading] = useState(false);

  const handleOpen = () => {
    setButtonFading(true);
    setTimeout(() => setIsOpen(true), 600);
  };

  const handleBloomComplete = useCallback(() => {
    setShowMemories(true);
  }, []);

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: "var(--romantic-gradient)",
      }}
    >
      {/* 3D Floating Hearts Background */}
      <FloatingHearts3D />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 py-12 gap-8">
        {/* Surprise Button */}
        {!isOpen && (
          <div
            className="transition-all duration-600"
            style={{
              opacity: buttonFading ? 0 : 1,
              transform: buttonFading ? "scale(0.8)" : "scale(1)",
              transition: "all 0.6s ease-out",
            }}
          >
            <SurpriseButton onClick={handleOpen} />
          </div>
        )}

        {/* Rose Bloom + Message */}
        {isOpen && <RoseBloom onBloomComplete={handleBloomComplete} />}

        {/* Memories Slideshow */}
        {showMemories && <MemoriesSlideshow />}
      </div>

      {/* Ambient bottom gradient */}
      <div className="fixed bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none z-0" />
    </div>
  );
};

export default Index;
