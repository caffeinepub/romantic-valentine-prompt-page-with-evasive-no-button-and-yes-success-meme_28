import { useState, useRef, useEffect } from 'react';
import { Heart } from 'lucide-react';

export default function ValentinePrompt() {
  const [accepted, setAccepted] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [isNoButtonMoved, setIsNoButtonMoved] = useState(false);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize No button position to center-right
    if (noButtonRef.current && !isNoButtonMoved) {
      const rect = noButtonRef.current.getBoundingClientRect();
      setNoButtonPosition({ x: 0, y: 0 });
    }
  }, [isNoButtonMoved]);

  const moveNoButton = () => {
    if (!containerRef.current || !noButtonRef.current) return;

    const container = containerRef.current.getBoundingClientRect();
    const button = noButtonRef.current.getBoundingClientRect();

    // Calculate safe boundaries (keep button fully visible)
    const maxX = container.width - button.width - 32;
    const maxY = container.height - button.height - 32;
    const minX = -button.width / 2;
    const minY = -button.height / 2;

    // Generate random position
    const newX = Math.random() * (maxX - minX) + minX;
    const newY = Math.random() * (maxY - minY) + minY;

    setNoButtonPosition({ x: newX, y: newY });
    setIsNoButtonMoved(true);
  };

  const handleNoHover = () => {
    moveNoButton();
  };

  const handleNoTouchStart = (e: React.TouchEvent) => {
    e.preventDefault();
    moveNoButton();
  };

  const handleYesClick = () => {
    setAccepted(true);
  };

  if (accepted) {
    return (
      <div className="flex flex-col items-center justify-center text-center space-y-8 animate-in fade-in duration-700">
        <div className="space-y-4">
          <div className="flex justify-center gap-2">
            <Heart className="w-12 h-12 text-romantic-primary fill-romantic-primary animate-pulse" />
            <Heart className="w-12 h-12 text-romantic-secondary fill-romantic-secondary animate-pulse delay-100" />
            <Heart className="w-12 h-12 text-romantic-primary fill-romantic-primary animate-pulse delay-200" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-romantic-primary">
            Yay! 💕
          </h1>
        </div>
        
        <div className="max-w-2xl w-full">
          <img
            src="/assets/generated/valentine-good-choice.dim_1200x800.png"
            alt="Good choice"
            className="w-full h-auto rounded-3xl shadow-2xl border-4 border-romantic-primary"
          />
        </div>

        <p className="text-2xl md:text-3xl font-semibold text-romantic-dark">
          I knew you'd say yes! 💖
        </p>

        <footer className="mt-12 text-sm text-romantic-muted">
          <p>
            Built with <Heart className="inline w-4 h-4 fill-romantic-primary text-romantic-primary" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== 'undefined' ? window.location.hostname : 'valentine-app'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-romantic-primary hover:text-romantic-secondary transition-colors underline"
            >
              caffeine.ai
            </a>
          </p>
          <p className="mt-1">© {new Date().getFullYear()}</p>
        </footer>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center justify-center text-center space-y-12 w-full max-w-4xl mx-auto min-h-[600px]"
    >
      <div className="space-y-6">
        <div className="flex justify-center gap-3 animate-bounce">
          <Heart className="w-16 h-16 text-romantic-primary fill-romantic-primary" />
          <Heart className="w-20 h-20 text-romantic-secondary fill-romantic-secondary" />
          <Heart className="w-16 h-16 text-romantic-primary fill-romantic-primary" />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-romantic-primary leading-tight">
          Will you be my
          <br />
          Valentine?
        </h1>
      </div>

      <div className="flex flex-col sm:flex-row gap-6 items-center justify-center relative z-10">
        <button
          onClick={handleYesClick}
          className="px-12 py-6 text-2xl md:text-3xl font-bold rounded-full bg-romantic-primary text-white hover:bg-romantic-primary-dark hover:scale-110 active:scale-95 transition-all duration-200 shadow-xl hover:shadow-2xl min-w-[180px] touch-manipulation"
        >
          Yes! 💖
        </button>

        <button
          ref={noButtonRef}
          onMouseEnter={handleNoHover}
          onTouchStart={handleNoTouchStart}
          style={{
            transform: isNoButtonMoved
              ? `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px)`
              : 'none',
            transition: isNoButtonMoved ? 'transform 0.3s ease-out' : 'none',
          }}
          className="px-12 py-6 text-2xl md:text-3xl font-bold rounded-full bg-romantic-light text-romantic-dark hover:bg-romantic-lighter border-4 border-romantic-border shadow-lg min-w-[180px] touch-manipulation cursor-pointer"
        >
          No
        </button>
      </div>

      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <Heart className="absolute top-10 left-10 w-12 h-12 text-romantic-accent fill-romantic-accent opacity-20 animate-pulse" />
        <Heart className="absolute top-20 right-20 w-16 h-16 text-romantic-secondary fill-romantic-secondary opacity-15 animate-pulse delay-300" />
        <Heart className="absolute bottom-20 left-20 w-14 h-14 text-romantic-primary fill-romantic-primary opacity-20 animate-pulse delay-500" />
        <Heart className="absolute bottom-10 right-10 w-10 h-10 text-romantic-accent fill-romantic-accent opacity-25 animate-pulse delay-700" />
      </div>

      <footer className="absolute bottom-4 left-0 right-0 text-xs text-romantic-muted">
        <p>
          Built with <Heart className="inline w-3 h-3 fill-romantic-primary text-romantic-primary" /> using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== 'undefined' ? window.location.hostname : 'valentine-app'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-romantic-primary hover:text-romantic-secondary transition-colors underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
