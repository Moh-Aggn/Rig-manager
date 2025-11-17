import { useState, useRef, useEffect } from "react";
import { Job } from "../types/job";
import { JobCard } from "./JobCard";
import { RigFixedInfo } from "./RigFixedInfo";
import { DropZone } from "./DropZone";
import { MoveIndicator } from "./MoveIndicator";

interface RigRowProps {
  rigName: string;
  team: string;
  group: string;
  hp: string;
  dateFrom: string;
  dateTo: string;
  days: string;
  jobs: Job[];
  dragState: {
    jobId: string;
    rigName: string;
    sourceIndex: number;
  } | null;
  dropTarget: {
    rigName: string;
    index: number;
  } | null;
  onDragStart: (jobId: string, rigName: string, sourceIndex: number) => void;
  onDragEnd: () => void;
  onDragOverDropZone: (rigName: string, index: number) => void;
  onDrop: (rigName: string, dropIndex: number) => void;
  selectedCard: {
    jobId: string;
    rigName: string;
    jobNumber: string;
    wellName: string;
  } | null;
  onCardSelect: (jobId: string, rigName: string, jobNumber: string, wellName: string) => void;
  onCardDeselect: () => void;
  onMoveToPosition: (rigName: string, targetIndex: number) => void;
  onDropZoneClick: (rigName: string, index: number) => void;
  onCancelMove: () => void;
  activeDropPosition: {
    rigName: string;
    index: number;
  } | null;
  isMoveMode: boolean;
  onMoveButtonClick: () => void;
  onMapClick?: () => void;
}

export function RigRow({
  rigName,
  team,
  group,
  hp,
  dateFrom,
  dateTo,
  days,
  jobs,
  dragState,
  dropTarget,
  onDragStart,
  onDragEnd,
  onDragOverDropZone,
  onDrop,
  selectedCard,
  onCardSelect,
  onCardDeselect,
  onMoveToPosition,
  onDropZoneClick,
  onCancelMove,
  activeDropPosition,
  isMoveMode,
  onMoveButtonClick,
  onMapClick
}: RigRowProps) {
  const [isHovered, setIsHovered] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const scrollIntervalRef = useRef<number | null>(null);

  // Check if we're dragging in this rig
  const isDraggingInThisRig = dragState !== null;

  // Check if a card is selected for moving (show drop zones in ALL rigs when in move mode)
  const isCardSelectedInThisRig = selectedCard && selectedCard.rigName === rigName;
  const shouldShowDropZones = isMoveMode && selectedCard !== null;

  // Auto-scroll logic
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer || (!isDraggingInThisRig && !dragState)) {
      // Clear any existing scroll interval
      if (scrollIntervalRef.current) {
        clearInterval(scrollIntervalRef.current);
        scrollIntervalRef.current = null;
      }
      return;
    }

    const handleDragOver = (e: DragEvent) => {
      const rect = scrollContainer.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const scrollSpeed = 10;
      const edgeThreshold = 100; // Distance from edge to trigger scroll

      // Clear existing interval
      if (scrollIntervalRef.current) {
        clearInterval(scrollIntervalRef.current);
        scrollIntervalRef.current = null;
      }

      // Scroll left when near left edge
      if (x < edgeThreshold && scrollContainer.scrollLeft > 0) {
        scrollIntervalRef.current = window.setInterval(() => {
          scrollContainer.scrollLeft -= scrollSpeed;
        }, 16); // ~60fps
      }
      // Scroll right when near right edge
      else if (x > rect.width - edgeThreshold) {
        const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;
        if (scrollContainer.scrollLeft < maxScroll) {
          scrollIntervalRef.current = window.setInterval(() => {
            scrollContainer.scrollLeft += scrollSpeed;
          }, 16); // ~60fps
        }
      }
    };

    const handleDragLeave = () => {
      if (scrollIntervalRef.current) {
        clearInterval(scrollIntervalRef.current);
        scrollIntervalRef.current = null;
      }
    };

    scrollContainer.addEventListener('dragover', handleDragOver);
    scrollContainer.addEventListener('dragleave', handleDragLeave);

    return () => {
      scrollContainer.removeEventListener('dragover', handleDragOver);
      scrollContainer.removeEventListener('dragleave', handleDragLeave);
      if (scrollIntervalRef.current) {
        clearInterval(scrollIntervalRef.current);
        scrollIntervalRef.current = null;
      }
    };
  }, [dragState]);

  // Calculate position number
  const getPositionNumber = (index: number) => {
    return `#${String(index + 1).padStart(2, '0')}`;
  };

  return (
    <div className="flex items-stretch relative shrink-0 w-full h-[322.33px]">
      {/* Fixed Rig Info - doesn't scroll */}
      <RigFixedInfo
        rigName={rigName}
        team={team}
        group={group}
        hp={hp}
        dateFrom={dateFrom}
        dateTo={dateTo}
        days={days}
        onViewMap={onMapClick}
      />

      {/* Scrollable Job Cards */}
      <div 
        className={`flex-1 overflow-x-auto overflow-y-hidden relative transition-all ${isHovered ? 'rig-row-scrollbar' : 'rig-row-scrollbar-hidden'}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        ref={scrollContainerRef}
      >
        <div className="flex items-start p-[16px] min-w-min h-full">
          {/* Drop zone at the beginning */}
          {isDraggingInThisRig && dropTarget && 
           dropTarget.rigName === rigName && 
           dropTarget.index === 0 && (
            <div className="mr-[16px]">
              <DropZone
                position={getPositionNumber(0)}
                onDrop={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onDrop(rigName, 0);
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onDragOverDropZone(rigName, 0);
                }}
                isActive={true}
              />
            </div>
          )}

          {/* Invisible drop trigger at the beginning */}
          {isDraggingInThisRig && jobs.length > 0 && (
            <div 
              className="w-[50px] h-[290px] shrink-0 absolute left-[16px] top-[16px] z-10"
              onDragEnter={(e) => {
                e.preventDefault();
                onDragOverDropZone(rigName, 0);
              }}
              onDragOver={(e) => {
                e.preventDefault();
                onDragOverDropZone(rigName, 0);
              }}
            />
          )}

          {/* Clickable zone at the beginning (for click-to-move) */}
          {shouldShowDropZones && jobs.length > 0 && !activeDropPosition && (
            <div 
              className="w-[32px] h-[290px] shrink-0 cursor-pointer hover:bg-blue-200 hover:bg-opacity-50 rounded transition-colors border-2 border-transparent hover:border-blue-400 hover:border-dashed mr-[16px]"
              onClick={() => onDropZoneClick(rigName, 0)}
              title="Click to drop here"
            />
          )}

          {/* Move indicator at the beginning (shown after clicking drop zone) */}
          {activeDropPosition && 
           activeDropPosition.rigName === rigName && 
           activeDropPosition.index === 0 && 
           selectedCard && (
            <div className="mr-[16px]">
              <MoveIndicator
                cardName={`${selectedCard.jobNumber} - ${selectedCard.wellName}`}
                onMove={() => {
                  onMoveToPosition(rigName, 0);
                }}
                onCancel={onCancelMove}
              />
            </div>
          )}

          {jobs.map((job, index) => {
            const isDraggingThisCard = isDraggingInThisRig && dragState.jobId === job.id;
            const showDropZoneAfter = dropTarget && 
                                     dropTarget.rigName === rigName && 
                                     dropTarget.index === index + 1 &&
                                     !isDraggingThisCard;
            const isThisCardSelected = selectedCard && selectedCard.jobId === job.id;
            
            // Click-based move indicator logic
            const showMoveIndicatorBefore = activeDropPosition && 
                                           activeDropPosition.rigName === rigName && 
                                           activeDropPosition.index === index &&
                                           index > 0 && // Don't show for index 0 (handled separately at the beginning)
                                           !isThisCardSelected;
            
            const showMoveIndicatorAfter = activeDropPosition && 
                                          activeDropPosition.rigName === rigName && 
                                          activeDropPosition.index === index + 1 &&
                                          !isThisCardSelected;
            
            // Show ONE clickable zone after each card (except the selected one)
            const showClickableZoneAfter = shouldShowDropZones &&
                                          !isThisCardSelected && 
                                          !activeDropPosition;

            return (
              <div key={job.id} className="flex items-start relative">
                {/* Card */}
                <div className="mr-[16px]">
                  <JobCard
                    job={job}
                    onDragStart={() => onDragStart(job.id, rigName, index)}
                    onDragEnd={onDragEnd}
                    isDragging={isDraggingThisCard}
                    isSelected={isThisCardSelected}
                    onSelect={() => onCardSelect(job.id, rigName, job.jobNumber, job.wellName)}
                    onDeselect={onCardDeselect}
                    onMoveButtonClick={onMoveButtonClick}
                    onMapClick={onMapClick}
                  />
                </div>

                {/* Invisible drop trigger after each card (for drag and drop) */}
                {isDraggingInThisRig && !isDraggingThisCard && (
                  <div 
                    className="w-[50px] h-[290px] shrink-0 absolute left-full top-0 z-10"
                    onDragEnter={(e) => {
                      e.preventDefault();
                      onDragOverDropZone(rigName, index + 1);
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      onDragOverDropZone(rigName, index + 1);
                    }}
                  />
                )}

                {/* Move indicator after this card (shown after clicking drop zone) */}
                {showMoveIndicatorAfter && selectedCard && (
                  <MoveIndicator
                    cardName={`${selectedCard.jobNumber} - ${selectedCard.wellName}`}
                    onMove={() => {
                      onMoveToPosition(rigName, index + 1);
                    }}
                    onCancel={onCancelMove}
                  />
                )}

                {/* Clickable zone after this card (for click-to-move) - ONE zone per gap */}
                {showClickableZoneAfter && (
                  <div 
                    className="w-[32px] h-[290px] shrink-0 cursor-pointer hover:bg-blue-200 hover:bg-opacity-50 rounded transition-colors border-2 border-transparent hover:border-blue-400 hover:border-dashed mr-[16px]"
                    onClick={() => onDropZoneClick(rigName, index + 1)}
                    title="Click to drop here"
                  />
                )}

                {/* Drop zone after this card (for drag and drop) */}
                {showDropZoneAfter && (
                  <div className="mr-[16px]">
                    <DropZone
                      position={getPositionNumber(index + 1)}
                      onDrop={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onDrop(rigName, index + 1);
                      }}
                      onDragOver={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onDragOverDropZone(rigName, index + 1);
                      }}
                      isActive={true}
                    />
                  </div>
                )}
              </div>
            );
          })}

          {/* Empty rig - drag and drop */}
          {jobs.length === 0 && dragState && (
            <div className="flex items-center justify-center min-w-[340px] h-[290px]">
              <DropZone
                position={getPositionNumber(0)}
                onDrop={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onDrop(rigName, 0);
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onDragOverDropZone(rigName, 0);
                }}
                isActive={dropTarget?.rigName === rigName}
              />
            </div>
          )}

          {/* Empty rig - click to move */}
          {jobs.length === 0 && !dragState && shouldShowDropZones && !activeDropPosition && (
            <div 
              className="flex items-center justify-center min-w-[340px] h-[290px] cursor-pointer hover:bg-blue-200 hover:bg-opacity-30 rounded transition-colors border-2 border-transparent hover:border-blue-400 hover:border-dashed"
              onClick={() => onDropZoneClick(rigName, 0)}
              title="Click to drop here"
            >
              <div className="text-center text-gray-400">
                <p className="text-sm">Drop card here</p>
              </div>
            </div>
          )}

          {/* Empty rig - move indicator after clicking */}
          {jobs.length === 0 && !dragState && activeDropPosition && 
           activeDropPosition.rigName === rigName && 
           activeDropPosition.index === 0 && 
           selectedCard && (
            <div className="flex items-center justify-center min-w-[340px] h-[290px]">
              <MoveIndicator
                cardName={`${selectedCard.jobNumber} - ${selectedCard.wellName}`}
                onMove={() => {
                  onMoveToPosition(rigName, 0);
                }}
                onCancel={onCancelMove}
              />
            </div>
          )}

          {/* Empty rig - no interaction */}
          {jobs.length === 0 && !dragState && !shouldShowDropZones && !activeDropPosition && (
            <div className="flex items-center justify-center min-w-[340px] h-[290px]">
              <div className="text-center text-gray-400">
                <p className="text-sm">No jobs for this rig</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}