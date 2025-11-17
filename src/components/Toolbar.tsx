import { useState } from "react";
import svgPaths from "../imports/svg-w1po1ayd6a";
// TODO: Replace these PNGs with SVG icons later for better scalability
import iconWorkover from "figma:asset/3b5ae20abdbb45360970721ca28c58b46a3088eb.png";
import iconInitialCom from "figma:asset/15fa51c8ca51b9adf5d94ec510b9e68dd011eedd.png";
import iconInstallation from "figma:asset/c4b7e4a15e71810c19b90d16202f42990b26ff27.png";
import iconNormal from "figma:asset/c81fa09e0241e9ac5a72d86f3fc843be563fed4e.png";

interface ToolbarProps {
  onSearch: (query: string) => void;
  onJobTypeFilter: (types: string[]) => void;
  onViewChange: (view: 'grid' | 'kanban') => void;
  currentView: 'grid' | 'kanban';
  onHistoryClick?: () => void;
}

export function Toolbar({ onSearch, onJobTypeFilter, onViewChange, currentView, onHistoryClick }: ToolbarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedJobTypes, setSelectedJobTypes] = useState<string[]>([]);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    onSearch(value);
  };

  const toggleJobType = (type: string) => {
    const newTypes = selectedJobTypes.includes(type)
      ? selectedJobTypes.filter(t => t !== type)
      : [...selectedJobTypes, type];
    setSelectedJobTypes(newTypes);
    onJobTypeFilter(newTypes);
  };

  return (
    <div className="bg-white relative rounded-[8px] w-full h-[56px]">
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0px_0px_0.667px] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="size-full">
        <div className="box-border content-stretch flex gap-[8px] items-start p-[8px] relative size-full">
          {/* Left Section - View Controls */}
          <div className="basis-0 content-stretch flex gap-[8px] grow h-[40px] items-center min-h-px min-w-px relative shrink-0">
            {/* View Type Buttons */}
            <div className="bg-gray-100 box-border content-stretch flex gap-[8px] items-center p-[4px] relative rounded-[10px] shrink-0 transition-colors">
              {/* Add New Button */}
              <button
                onClick={() => {/* Will be handled in App */}}
                className="bg-[#0060a9] box-border content-stretch flex gap-[8px] items-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] shrink-0 hover:bg-[#004d8a] transition-colors"
              >
                <div className="relative shrink-0 size-[16px]">
                  <div className="absolute inset-[12.5%]">
                    <div className="absolute inset-[-5.56%]" style={{ "--stroke-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                        <path d={svgPaths.p3b86be00} stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-[12.5%] left-1/2 right-1/2 top-[12.5%]">
                    <div className="absolute inset-[-5.56%_-0.67px]" style={{ "--stroke-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 14">
                        <path d="M0.666667 0.666667V12.6667" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                      </svg>
                    </div>
                  </div>
                </div>
              </button>

              {/* Grid View Button */}
              <button
                onClick={() => onViewChange('grid')}
                className={`box-border content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative rounded-[8px] shrink-0 hover:bg-gray-200 transition-colors ${currentView === 'grid' ? 'bg-white' : ''}`}
              >
                <div className="relative shrink-0 size-[16px]">
                  <div className="absolute inset-[12.5%_58.33%_58.33%_12.5%]">
                    <div className="absolute inset-[-14.29%]" style={{ "--stroke-0": "rgba(54, 65, 83, 1)" } as React.CSSProperties}>
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
                        <path d={svgPaths.p36e41e00} stroke="var(--stroke-0, #364153)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute inset-[12.5%_12.5%_58.33%_58.33%]">
                    <div className="absolute inset-[-14.29%]" style={{ "--stroke-0": "rgba(54, 65, 83, 1)" } as React.CSSProperties}>
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
                        <path d={svgPaths.p36e41e00} stroke="var(--stroke-0, #364153)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute inset-[58.33%_12.5%_12.5%_58.33%]">
                    <div className="absolute inset-[-14.29%]" style={{ "--stroke-0": "rgba(54, 65, 83, 1)" } as React.CSSProperties}>
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
                        <path d={svgPaths.p36e41e00} stroke="var(--stroke-0, #364153)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute inset-[58.33%_58.33%_12.5%_12.5%]">
                    <div className="absolute inset-[-14.29%]" style={{ "--stroke-0": "rgba(54, 65, 83, 1)" } as React.CSSProperties}>
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
                        <path d={svgPaths.p36e41e00} stroke="var(--stroke-0, #364153)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                      </svg>
                    </div>
                  </div>
                </div>
              </button>

              {/* Kanban View Button */}
              <button
                onClick={() => onViewChange('kanban')}
                className={`box-border content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative rounded-[8px] shrink-0 hover:bg-gray-200 transition-colors ${currentView === 'kanban' ? 'bg-white' : ''}`}
              >
                <div className="relative shrink-0 size-[16px]">
                  <div className="absolute inset-[12.5%_12.5%_58.33%_58.33%]">
                    <div className="absolute inset-[-14.29%]" style={{ "--stroke-0": "rgba(54, 65, 83, 1)" } as React.CSSProperties}>
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
                        <path d={svgPaths.p3822980} stroke="var(--stroke-0, #364153)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute inset-[16.67%_16.67%_58.33%_58.33%]">
                    <div className="absolute inset-[-16.67%]" style={{ "--stroke-0": "rgba(54, 65, 83, 1)" } as React.CSSProperties}>
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
                        <path d={svgPaths.p39dbf080} stroke="var(--stroke-0, #364153)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute inset-[58.33%_58.33%_12.5%_12.5%]">
                    <div className="absolute inset-[-14.29%]" style={{ "--stroke-0": "rgba(54, 65, 83, 1)" } as React.CSSProperties}>
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
                        <path d={svgPaths.p3822980} stroke="var(--stroke-0, #364153)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute inset-[58.33%_58.33%_16.67%_16.67%]">
                    <div className="absolute inset-[-16.67%]" style={{ "--stroke-0": "rgba(54, 65, 83, 1)" } as React.CSSProperties}>
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
                        <path d={svgPaths.p1efb2580} stroke="var(--stroke-0, #364153)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                      </svg>
                    </div>
                  </div>
                </div>
              </button>
            </div>

            {/* Filter Button */}
            <button className="bg-gray-100 box-border content-stretch flex gap-[8px] h-full items-center justify-center px-[16.667px] py-[8.667px] relative rounded-[10px] shrink-0 w-[40px] hover:bg-gray-200 transition-colors">
              <div aria-hidden="true" className="absolute border border-[#d1d5dc] border-solid inset-0 pointer-events-none rounded-[10px]" />
              <div className="relative shrink-0 size-[16px]">
                <div className="absolute inset-[12.5%_8.34%_8.33%_8.33%]">
                  <div className="absolute inset-[-5.26%_-5%]" style={{ "--stroke-0": "rgba(54, 65, 83, 1)" } as React.CSSProperties}>
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 14">
                      <path d={svgPaths.p5810b00} stroke="var(--stroke-0, #364153)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                    </svg>
                  </div>
                </div>
              </div>
            </button>

            {/* Search Input */}
            <div className="basis-0 bg-gray-50 grow h-full min-h-px min-w-px relative rounded-[10px] shrink-0">
              <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
                <div className="box-border content-stretch flex gap-[8px] items-center px-[8px] py-0 relative size-full">
                  <div className="relative shrink-0 size-[16px]">
                    <div className="absolute inset-[69.42%_12.5%_12.5%_69.42%]">
                      <div className="absolute inset-[-23.04%]" style={{ "--stroke-0": "rgba(153, 161, 175, 1)" } as React.CSSProperties}>
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 5">
                          <path d="M3.56 3.56L0.666667 0.666667" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                        </svg>
                      </div>
                    </div>
                    <div className="absolute inset-[12.5%_20.83%_20.83%_12.5%]">
                      <div className="absolute inset-[-6.25%]" style={{ "--stroke-0": "rgba(153, 161, 175, 1)" } as React.CSSProperties}>
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
                          <path d={svgPaths.p1b38bb40} stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    placeholder="Search work orders..."
                    className="flex-1 bg-transparent border-none outline-none font-['Roboto:Regular',sans-serif] font-normal text-[14px] text-[rgba(10,10,10,0.5)] placeholder:text-[rgba(10,10,10,0.5)]"
                    style={{ fontVariationSettings: "'wdth' 100" }}
                  />
                </div>
              </div>
              <div aria-hidden="true" className="absolute border border-[#d1d5dc] border-solid inset-0 pointer-events-none rounded-[10px]" />
            </div>

            {/* Schedule Only Dropdown */}
            <button className="bg-gray-100 box-border content-stretch flex gap-[16px] h-[41.333px] items-center px-[16.667px] py-[8.667px] relative rounded-[10px] shrink-0 hover:bg-gray-200 transition-colors">
              <div aria-hidden="true" className="absolute border border-[#d1d5dc] border-solid inset-0 pointer-events-none rounded-[10px]" />
              <div className="flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#364153] text-[16px] text-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
                <p className="leading-[24px] whitespace-pre">Schedule Only</p>
              </div>
              <div className="h-[5.7px] relative shrink-0 w-[10px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6">
                  <path clipRule="evenodd" d={svgPaths.p32d32200} fill="var(--fill-0, #161616)" fillRule="evenodd" />
                </svg>
              </div>
            </button>

            {/* Workover Dropdown */}
            <select className="bg-gray-100 box-border border border-[#d1d5dc] rounded-[10px] h-[41.333px] px-[16.667px] py-[8.667px] font-['Roboto:Regular',sans-serif] font-normal text-[#364153] text-[16px] hover:bg-gray-200 transition-colors cursor-pointer appearance-none bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAiIGhlaWdodD0iNiIgdmlld0JveD0iMCAwIDEwIDYiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTEgMUw1IDVMOSAxIiBzdHJva2U9IiMxNjE2MTYiIHN0cm9rZS13aWR0aD0iMS41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5jam9pbj0icm91bmQiLz48L3N2Zz4=')] bg-[right_16.667px_center] bg-no-repeat pr-[45px]">
              <option value="workover">Workover</option>
              <option value="option2">Option2</option>
              <option value="option3">Option3</option>
            </select>
          </div>

          {/* Divider */}
          <div className="box-border content-stretch flex flex-col h-[40px] items-start px-[4px] py-0 relative shrink-0 w-[9px]">
            <div className="bg-[#d1d5dc] h-[32px] shrink-0 w-px" />
          </div>

          {/* History Button */}
          <button
            onClick={onHistoryClick}
            className="bg-gray-100 box-border content-stretch flex gap-[8px] h-[40px] items-center px-[16.667px] py-[8.667px] relative rounded-[10px] shrink-0 hover:bg-gray-200 transition-colors"
          >
            <div aria-hidden="true" className="absolute border border-[#d1d5dc] border-solid inset-0 pointer-events-none rounded-[10px]" />
            <div className="relative shrink-0 size-[16px]">
              <div className="absolute inset-[12.5%]">
                <div className="absolute inset-[-5.56%]" style={{ "--stroke-0": "rgba(54, 65, 83, 1)" } as React.CSSProperties}>
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                    <path d={svgPaths.p252ee980} stroke="var(--stroke-0, #364153)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                  </svg>
                </div>
              </div>
              <div className="absolute inset-[12.5%_66.67%_66.67%_12.5%]">
                <div className="absolute inset-[-20%]" style={{ "--stroke-0": "rgba(54, 65, 83, 1)" } as React.CSSProperties}>
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 5">
                    <path d="M0.666667 0.666667V4H4" stroke="var(--stroke-0, #364153)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                  </svg>
                </div>
              </div>
              <div className="absolute bottom-[41.67%] left-1/2 right-[33.33%] top-[29.17%]">
                <div className="absolute inset-[-14.29%_-25.01%_-14.29%_-25%]" style={{ "--stroke-0": "rgba(54, 65, 83, 1)" } as React.CSSProperties}>
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 6">
                    <path d={svgPaths.p1ba2ed00} stroke="var(--stroke-0, #364153)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#364153] text-[16px] text-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
              <p className="leading-[24px] whitespace-pre">History</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}