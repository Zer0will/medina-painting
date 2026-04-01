import { useState, useRef, useCallback } from "react";
import { ChevronsLeftRight } from "lucide-react";

interface ImageComparisonProps {
  beforeImage: string;
  afterImage: string;
  altBefore?: string;
  altAfter?: string;
}

export function ImageComparison({
  beforeImage,
  afterImage,
  altBefore = "Before",
  altAfter = "After",
}: ImageComparisonProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  // Ref mirrors isDragging to avoid stale closures in pointermove handler
  const isDraggingRef = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setSliderPosition(
      Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100))
    );
  }, []);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      // Capture the pointer so drag continues even outside the element
      e.currentTarget.setPointerCapture(e.pointerId);
      isDraggingRef.current = true;
      setIsDragging(true);
      updatePosition(e.clientX);
    },
    [updatePosition]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isDraggingRef.current) return;
      updatePosition(e.clientX);
    },
    [updatePosition]
  );

  const handlePointerUp = useCallback(() => {
    isDraggingRef.current = false;
    setIsDragging(false);
  }, []);

  // Keyboard support: left/right arrow keys nudge the slider
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      setSliderPosition(p => Math.max(0, p - 2));
    } else if (e.key === "ArrowRight") {
      setSliderPosition(p => Math.min(100, p + 2));
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full select-none overflow-hidden rounded-lg shadow-xl"
      style={{
        cursor: isDragging ? "ew-resize" : "col-resize",
        // Prevents browser from intercepting touch gestures as page scroll
        touchAction: "none",
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {/* Before label */}
      <span className="absolute top-3 left-3 z-10 bg-navy/70 text-white text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded pointer-events-none">
        Before
      </span>
      {/* After label */}
      <span className="absolute top-3 right-3 z-10 bg-gold/90 text-navy text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded pointer-events-none">
        After
      </span>

      {/* After image — clipped to reveal only the left portion */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <img
          src={afterImage}
          alt={altAfter}
          className="h-full w-full object-cover object-left"
          draggable={false}
        />
      </div>

      {/* Before image — base layer */}
      <img
        src={beforeImage}
        alt={altBefore}
        className="block h-full w-full object-cover object-left pointer-events-none"
        draggable={false}
      />

      {/* Divider line + handle */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white/80 flex items-center justify-center pointer-events-none"
        style={{ left: `calc(${sliderPosition}% - 1px)` }}
      >
        <div
          role="slider"
          aria-valuenow={Math.round(sliderPosition)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Comparison slider"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          className={`bg-white rounded-full h-10 w-10 flex items-center justify-center shadow-lg transition-transform duration-150 pointer-events-auto focus:outline-none focus:ring-2 focus:ring-gold ${
            isDragging ? "scale-110 shadow-xl" : ""
          }`}
        >
          <ChevronsLeftRight className="w-5 h-5 text-navy" />
        </div>
      </div>
    </div>
  );
}
