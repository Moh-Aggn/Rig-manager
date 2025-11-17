interface MoveIndicatorProps {
  cardName: string;
  onMove: () => void;
  onCancel: () => void;
}

export function MoveIndicator({ cardName, onMove, onCancel }: MoveIndicatorProps) {
  return (
    <div className="flex items-center justify-center w-[340px] h-[290px] mr-[16px] relative">
      <div className="absolute inset-0 bg-blue-50 border-2 border-dashed border-blue-400 rounded-[8px] flex items-center justify-center">
        <div className="text-center px-4">
          <p className="text-sm text-gray-600 mb-3">Drop <span className="font-medium">{cardName}</span> here</p>
          <div className="flex gap-2 justify-center">
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onMove();
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Drop Here
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onCancel();
              }}
              className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}