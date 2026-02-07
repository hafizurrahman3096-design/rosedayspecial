interface SurpriseButtonProps {
  onClick: () => void;
}

const SurpriseButton = ({ onClick }: SurpriseButtonProps) => {
  return (
    <button
      onClick={onClick}
      className="
        relative px-10 py-5 
        font-romantic text-3xl sm:text-4xl 
        text-primary-foreground 
        bg-gradient-to-r from-primary via-rose-glow to-primary
        rounded-full 
        animate-glow-pulse
        hover:scale-110
        active:scale-95
        transition-transform duration-300
        cursor-pointer
        border-2 border-gold/30
      "
    >
      <span className="relative z-10">Open Surprise 💖</span>
      
      {/* Animated ring */}
      <span className="absolute inset-0 rounded-full border-2 border-primary/50 animate-ping" />
    </button>
  );
};

export default SurpriseButton;
