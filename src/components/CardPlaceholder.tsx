interface CardPlaceholderProps {
  jobNumber: string;
}

export function CardPlaceholder({ jobNumber }: CardPlaceholderProps) {
  return (
    <div className="bg-gray-200 relative rounded-[14px] shrink-0 w-[340px] h-[290px] opacity-60 mr-[16px] animate-pulse">
      <div className="overflow-clip rounded-[inherit] size-full">
        {/* Hash pattern background with improved styling */}
        <div 
          className="w-full h-full flex items-center justify-center relative"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 10px,
              rgba(100, 116, 139, 0.15) 10px,
              rgba(100, 116, 139, 0.15) 20px
            ),
            repeating-linear-gradient(
              -45deg,
              transparent,
              transparent 10px,
              rgba(100, 116, 139, 0.15) 10px,
              rgba(100, 116, 139, 0.15) 20px
            )`
          }}
        >
          {/* Content */}
          <div className="text-center z-10 bg-white/80 backdrop-blur-sm rounded-lg px-6 py-4 shadow-md">
            <div className="flex items-center justify-center mb-2">
              <svg className="w-6 h-6 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
              </svg>
              <p className="text-gray-600 font-semibold text-lg">Moving {jobNumber}</p>
            </div>
            <p className="text-gray-500 text-xs font-medium">Original position</p>
          </div>
        </div>
      </div>
      
      {/* Dashed border */}
      <div
        aria-hidden="true"
        className="absolute border-2 border-dashed border-gray-400 inset-0 pointer-events-none rounded-[14px]"
      />
      
      {/* Corner indicators */}
      <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-gray-400 rounded-tl" />
      <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-gray-400 rounded-tr" />
      <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-gray-400 rounded-bl" />
      <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-gray-400 rounded-br" />
    </div>
  );
}
