interface DropZoneProps {
  position: string;
  onDrop: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragOver: (e: React.DragEvent<HTMLDivElement>) => void;
  isActive: boolean;
}

export function DropZone({ position, onDrop, onDragOver, isActive }: DropZoneProps) {
  if (!isActive) {
    return null;
  }

  return (
    <div
      className="shrink-0 w-[340px] h-[290px] transition-all duration-200 animate-in fade-in zoom-in-95"
      onDrop={onDrop}
      onDragOver={onDragOver}
      onDragLeave={(e) => {
        e.stopPropagation();
      }}
    >
      <div className="w-full h-full border-2 border-dashed border-blue-500 bg-blue-50/80 rounded-[14px] flex flex-col items-center justify-center gap-4 shadow-lg">
        {/* Animated Arrow */}
        <div className="animate-bounce">
          <svg
            className="w-16 h-16 text-blue-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
        
        {/* Text */}
        <div className="text-center px-4">
          <p className="text-blue-700 font-semibold text-base mb-1">Drop here</p>
          <p className="text-blue-600 text-sm font-medium">New position: {position}</p>
        </div>

        {/* Pulsing border effect */}
        <div className="absolute inset-0 rounded-[14px] border-2 border-blue-400 animate-ping opacity-20 pointer-events-none" />
      </div>
    </div>
  );
}
