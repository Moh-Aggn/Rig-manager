import { useState } from "react";
import { Job } from "../types/job";
import svgPaths from "../imports/svg-yu2b775n9c";
// TODO: Replace these PNGs with SVG icons later for better scalability
import iconWorkover from "figma:asset/3b5ae20abdbb45360970721ca28c58b46a3088eb.png";
import iconInitialCom from "figma:asset/15fa51c8ca51b9adf5d94ec510b9e68dd011eedd.png";
import iconInstallation from "figma:asset/c4b7e4a15e71810c19b90d16202f42990b26ff27.png";
import iconNormal from "figma:asset/c81fa09e0241e9ac5a72d86f3fc843be563fed4e.png";

interface JobCardProps {
  job: Job;
  onDragStart?: () => void;
  onDragEnd?: () => void;
  isDragging?: boolean;
  isSelected?: boolean;
  onSelect?: () => void;
  onDeselect?: () => void;
  onMoveButtonClick?: () => void;
}

export function JobCard({
  job,
  onDragStart,
  onDragEnd,
  isDragging = false,
  isSelected = false,
  onSelect,
  onDeselect,
  onMoveButtonClick,
}: JobCardProps) {
  const [isGrabbing, setIsGrabbing] = useState(false);
  const [isDraggingActive, setIsDraggingActive] = useState(false);

  // Function to render icon based on job type
  const renderIcon = () => {
    switch (job.iconType) {
      case "workover":
        return (
          <div className="bg-[#eeeeee] content-stretch flex gap-[10px] items-center justify-center relative rounded-[4px] shrink-0 size-[50px]">
            <div className="relative shrink-0 size-[30px]">
              {/* TODO: Replace with SVG later */}
              <img
                src={iconWorkover}
                alt="Workover"
                className="w-[30px] h-[30px] object-contain"
              />
            </div>
          </div>
        );
      case "installation":
        return (
          <div className="bg-[#eeeeee] content-stretch flex gap-[10px] items-center justify-center relative rounded-[4px] shrink-0 size-[50px]">
            <div className="relative shrink-0 size-[30px]">
              {/* TODO: Replace with SVG later */}
              <img
                src={iconInstallation}
                alt="Installation"
                className="w-[30px] h-[30px] object-contain"
              />
            </div>
          </div>
        );
      case "initial-com":
        return (
          <div className="bg-[#eeeeee] content-stretch flex gap-[10px] items-center justify-center relative rounded-[4px] shrink-0 size-[50px]">
            <div className="relative shrink-0 size-[30px]">
              {/* TODO: Replace with SVG later */}
              <img
                src={iconInitialCom}
                alt="Initial Com"
                className="w-[30px] h-[30px] object-contain"
              />
            </div>
          </div>
        );
      case "normal":
        return (
          <div className="bg-[#eeeeee] content-stretch flex gap-[10px] items-center justify-center relative rounded-[4px] shrink-0 size-[50px]">
            <div className="relative shrink-0 size-[30px]">
              {/* TODO: Replace with SVG later - awaiting 4th PNG icon */}
              <img
                src={iconNormal}
                alt="Normal"
                className="w-[30px] h-[30px] object-contain"
              />
            </div>
          </div>
        );
    }
  };

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.stopPropagation();
    setIsGrabbing(true);
    setIsDraggingActive(true); // Mark as dragging to prevent onClick
    
    // Set drag data
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', job.id);
    
    // Create a custom drag image
    const dragImage = e.currentTarget.cloneNode(true) as HTMLElement;
    dragImage.style.opacity = '0.8';
    dragImage.style.transform = 'rotate(-2deg)';
    dragImage.style.position = 'absolute';
    dragImage.style.top = '-9999px';
    document.body.appendChild(dragImage);
    e.dataTransfer.setDragImage(dragImage, 170, 145);
    setTimeout(() => document.body.removeChild(dragImage), 0);
    
    onDragStart?.();
  };

  const handleDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
    e.stopPropagation();
    setIsGrabbing(false);
    // Reset after a delay to prevent onClick from firing right after drag
    setTimeout(() => setIsDraggingActive(false), 100);
    onDragEnd?.();
  };

  const handleClick = () => {
    // Don't handle clicks during or right after drag operations
    if (isDraggingActive) return;
    
    if (isSelected) {
      onDeselect?.();
    } else {
      onSelect?.();
    }
  };

  return (
    <div
      className={`relative rounded-[14px] shrink-0 w-[340px] h-[290px] transition-all duration-200 select-none ${
        isDragging || isGrabbing
          ? 'bg-gray-100 dark:bg-gray-700 opacity-40 cursor-grabbing shadow-inner border-2 border-dashed border-gray-400 dark:border-gray-500' 
          : 'bg-white dark:bg-gray-800 cursor-grab hover:shadow-lg'
      }`}
      draggable={!isDragging}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={handleClick}
    >
      <div className={`overflow-clip rounded-[inherit] size-full ${isDragging ? 'opacity-30' : ''}`}>
        <div className="box-border content-stretch flex flex-col items-start p-[2px] relative w-full">
          {/* Header Section */}
          <div className="relative shrink-0 w-full">
            <div
              aria-hidden="true"
              className="absolute border-[0px_0px_0.667px] border-gray-200 border-solid inset-0 pointer-events-none"
            />
            <div className="size-full">
              <div className="box-border content-stretch flex flex-col gap-[16px] items-start px-[12px] py-[10px] relative w-full">
                <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full">
                  {/* Icon */}
                  {renderIcon()}

                  {/* Title and Details */}
                  <div className="basis-0 box-border content-stretch flex flex-col grow h-[50px] items-start justify-between min-h-px min-w-px px-0 py-px relative shrink-0">
                    <div className="content-stretch flex font-['Roboto:SemiBold',sans-serif] font-semibold items-start leading-[0] relative shrink-0 text-[#101828] dark:text-gray-100 text-[14px] w-full">
                      <div
                        className="flex flex-col justify-center relative shrink-0 text-nowrap"
                        style={{
                          fontVariationSettings: "'wdth' 100",
                        }}
                      >
                        <p className="leading-[17.5px] whitespace-pre">
                          {job.wellName}
                        </p>
                      </div>
                      <div
                        className="basis-0 flex flex-col grow justify-center min-h-px min-w-px relative shrink-0 text-right"
                        style={{
                          fontVariationSettings: "'wdth' 100",
                        }}
                      >
                        <p className="leading-[17.5px]">
                          {job.jobNumber}
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                      <div className="content-stretch flex gap-[6px] items-center relative shrink-0 w-full">
                        <div
                          className="flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#636363] text-[10px] text-nowrap"
                          style={{
                            fontVariationSettings: "'wdth' 100",
                          }}
                        >
                          <p className="leading-[14px] whitespace-pre">
                            {job.jobType}
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[6px] items-center relative shrink-0 w-full">
                        <div
                          className="flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#636363] text-[10px] text-nowrap"
                          style={{
                            fontVariationSettings: "'wdth' 100",
                          }}
                        >
                          <p className="leading-[14px] whitespace-pre">
                            Producer - ({job.producer})
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Middle Section - Details */}
          <div className="relative shrink-0 w-full">
            <div className="size-full">
              <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[12px] py-[8px] relative w-full">
                <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
                  {/* Date Range */}
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
                    <div className="content-stretch flex flex-col h-[16px] items-center justify-center relative shrink-0 w-[14px]">
                      <div className="relative shrink-0 size-[14px]">
                        <svg
                          className="block size-full"
                          fill="none"
                          preserveAspectRatio="none"
                          viewBox="0 0 14 14"
                        >
                          <g>
                            <path
                              d="M4.66667 1.16667V3.5"
                              stroke="var(--stroke-0, #155DFC)"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.16667"
                            />
                            <path
                              d="M9.33333 1.16667V3.5"
                              stroke="var(--stroke-0, #155DFC)"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.16667"
                            />
                            <path
                              d={svgPaths.p24a2b500}
                              stroke="var(--stroke-0, #155DFC)"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.16667"
                            />
                            <path
                              d="M1.75 5.83333H12.25"
                              stroke="var(--stroke-0, #155DFC)"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.16667"
                            />
                          </g>
                        </svg>
                      </div>
                    </div>
                    <div
                      className="basis-0 flex flex-col font-['Roboto:Medium',sans-serif] font-medium grow h-[10px] justify-center leading-[0] min-h-px min-w-px relative shrink-0 text-[#636363] text-[12px]"
                      style={{
                        fontVariationSettings: "'wdth' 100",
                      }}
                    >
                      <p className="leading-[14px]">
                        {job.dateRange}
                      </p>
                    </div>
                  </div>

                  {/* Days */}
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
                    <div className="relative shrink-0 size-[14px]">
                      <svg
                        className="block size-full"
                        fill="none"
                        preserveAspectRatio="none"
                        viewBox="0 0 14 14"
                      >
                        <g>
                          <path
                            d="M7 3.5V7L9.33333 8.16667"
                            stroke="var(--stroke-0, #155DFC)"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.16667"
                          />
                          <path
                            d={svgPaths.pc012c00}
                            stroke="var(--stroke-0, #155DFC)"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.16667"
                          />
                        </g>
                      </svg>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0">
                      <div
                        className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#636363] text-[12px] text-nowrap"
                        style={{
                          fontVariationSettings: "'wdth' 100",
                        }}
                      >
                        <p className="leading-[14px] whitespace-pre">
                          {job.days}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Rig */}
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
                    <div className="h-[15px] relative shrink-0 w-[14px]">
                      <svg
                        className="block size-full"
                        fill="none"
                        preserveAspectRatio="none"
                        viewBox="0 0 14 15"
                      >
                        <g>
                          <path
                            d={svgPaths.p2835200}
                            fill="var(--fill-0, #636363)"
                          />
                        </g>
                      </svg>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0">
                      <div
                        className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#636363] text-[12px] text-nowrap"
                        style={{
                          fontVariationSettings: "'wdth' 100",
                        }}
                      >
                        <p className="leading-[14px] whitespace-pre">
                          {job.rig}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Production (if available) */}
                  {job.expectedProduction &&
                    job.currentProduction && (
                      <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
                        <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
                          <div className="relative shrink-0 size-[14px]">
                            <svg
                              className="block size-full"
                              fill="none"
                              preserveAspectRatio="none"
                              viewBox="0 0 14 14"
                            >
                              <g>
                                <path
                                  d={svgPaths.p3471a100}
                                  stroke="var(--stroke-0, #155DFC)"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="1.16667"
                                />
                                <path
                                  d={svgPaths.p1977ee80}
                                  stroke="var(--stroke-0, #155DFC)"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="1.16667"
                                />
                              </g>
                            </svg>
                          </div>
                          <div className="content-stretch flex flex-col items-start relative shrink-0">
                            <div
                              className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#155dfc] text-[12px] text-nowrap"
                              style={{
                                fontVariationSettings:
                                  "'wdth' 100",
                              }}
                            >
                              <p className="leading-[14px] whitespace-pre">
                                {job.expectedProduction}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
                          <div className="relative shrink-0 size-[14px]">
                            <svg
                              className="block size-full"
                              fill="none"
                              preserveAspectRatio="none"
                              viewBox="0 0 14 14"
                            >
                              <g>
                                <path
                                  d={svgPaths.p3471a100}
                                  stroke="var(--stroke-0, #636363)"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="1.16667"
                                />
                                <path
                                  d={svgPaths.p1977ee80}
                                  stroke="var(--stroke-0, #636363)"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="1.16667"
                                />
                              </g>
                            </svg>
                          </div>
                          <div className="content-stretch flex flex-col items-start relative shrink-0">
                            <div
                              className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#636363] text-[12px] text-nowrap"
                              style={{
                                fontVariationSettings:
                                  "'wdth' 100",
                              }}
                            >
                              <p className="leading-[14px] whitespace-pre">
                                {job.currentProduction}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                </div>

                {/* Equipment Tags */}
                <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full">
                  {job.equipmentTags.map((tag, index) => (
                    <div
                      key={index}
                      className="basis-0 bg-[#eeeeee] grow min-h-px min-w-px relative rounded-[4px] shrink-0"
                    >
                      <div
                        aria-hidden="true"
                        className="absolute border border-[#eeeeee] border-solid inset-0 pointer-events-none rounded-[4px]"
                      />
                      <div className="flex flex-col items-center justify-center size-full">
                        <div className="box-border content-stretch flex flex-col items-center justify-center px-[10.667px] py-[4.667px] relative w-full">
                          <div
                            className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#636363] text-[10px] text-nowrap"
                            style={{
                              fontVariationSettings:
                                "'wdth' 100",
                            }}
                          >
                            <p className="leading-[14px] whitespace-pre">
                              {tag}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Tags Section */}
          <div className="relative shrink-0 w-full">
            <div
              aria-hidden="true"
              className="absolute border-[0.5px_0px_0px] border-gray-200 border-solid inset-0 pointer-events-none"
            />
            <div className="size-full">
              <div className="box-border content-stretch flex flex-col gap-[6px] items-start p-[12px] relative w-full">
                {/* Status Labels (Red or Green) - Always show for all cards */}
                <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
                  {/* First row - 3 labels */}
                  <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full">
                    {job.statusLabels.slice(0, 3).map((label, index) => (
                      <div
                        key={index}
                        className={`basis-0 box-border content-stretch flex flex-col grow items-center min-h-px min-w-px px-0 py-[6px] relative rounded-[4px] shrink-0 ${
                          label.status === 'green' 
                            ? 'bg-[#a7f0ba]' 
                            : 'bg-[#ffd7d9]'
                        }`}
                      >
                        <div
                          className={`flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[10px] text-center text-nowrap ${
                            label.status === 'green'
                              ? 'text-[#0e6027]'
                              : 'text-[#9d1023]'
                          }`}
                          style={{
                            fontVariationSettings: "'wdth' 100",
                          }}
                        >
                          <p className="leading-[15px] whitespace-pre">
                            {label.name}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  {/* Second row - 3 labels */}
                  <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full">
                    {job.statusLabels.slice(3, 6).map((label, index) => (
                      <div
                        key={index + 3}
                        className={`basis-0 box-border content-stretch flex flex-col grow items-center min-h-px min-w-px px-0 py-[6px] relative rounded-[4px] shrink-0 ${
                          label.status === 'green' 
                            ? 'bg-[#a7f0ba]' 
                            : 'bg-[#ffd7d9]'
                        }`}
                      >
                        <div
                          className={`flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[10px] text-center text-nowrap ${
                            label.status === 'green'
                              ? 'text-[#0e6027]'
                              : 'text-[#9d1023]'
                          }`}
                          style={{
                            fontVariationSettings: "'wdth' 100",
                          }}
                        >
                          <p className="leading-[15px] whitespace-pre">
                            {label.name}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-gray-200 border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]"
      />
      
      {/* Move Button - shown when card is selected */}
      {isSelected && (
        <div className="absolute top-3 right-3 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMoveButtonClick?.();
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-md text-sm font-medium transition-colors shadow-lg flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
            Move
          </button>
        </div>
      )}

      {/* Selection Border - shown when card is selected */}
      {isSelected && (
        <div className="absolute inset-0 border-4 border-blue-500 rounded-[14px] pointer-events-none z-5" />
      )}
    </div>
  );
}