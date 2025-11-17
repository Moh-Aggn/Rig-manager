import { useState } from "react";
import svgPaths from "../imports/svg-w1po1ayd6a";
import iconWorkover from "figma:asset/3b5ae20abdbb45360970721ca28c58b46a3088eb.png";
import iconInitialCom from "figma:asset/15fa51c8ca51b9adf5d94ec510b9e68dd011eedd.png";
import iconInstallation from "figma:asset/c4b7e4a15e71810c19b90d16202f42990b26ff27.png";
import iconNormal from "figma:asset/c81fa09e0241e9ac5a72d86f3fc843be563fed4e.png";

interface BottomBarProps {
  onJobTypeFilter: (types: string[]) => void;
  totalJobCounts: {
    workover: number;
    installation: number;
    'initial-com': number;
    normal: number;
  };
  totalRigs: number;
  totalJobs: number;
  onSave: () => void;
  onUndo: () => void;
  hasUnsavedChanges: boolean;
  changesCount: number;
}

export function BottomBar({ onJobTypeFilter, totalJobCounts, totalRigs, totalJobs, onSave, onUndo, hasUnsavedChanges, changesCount }: BottomBarProps) {
  const [selectedJobTypes, setSelectedJobTypes] = useState<string[]>([]);

  const toggleJobType = (type: string) => {
    const newTypes = selectedJobTypes.includes(type)
      ? selectedJobTypes.filter(t => t !== type)
      : [...selectedJobTypes, type];
    setSelectedJobTypes(newTypes);
    onJobTypeFilter(newTypes);
  };

  return (
    <div className="bg-white border-t border-gray-200 px-4 py-3 transition-colors">
      <div className="flex items-center justify-between">
        {/* Left Side - Well Type Filters */}
        <div className="flex items-center gap-4">
          
          {/* Job Type Filter Icons with Counts */}
          <div className="bg-transparent box-border content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative rounded-[10px]">
            
            {/* Workover Icon */}
            <button
              onClick={() => toggleJobType('workover')}
              className={`flex items-center gap-1.5 relative shrink-0 transition-opacity ${selectedJobTypes.includes('workover') || selectedJobTypes.length === 0 ? 'opacity-100' : 'opacity-40'}`}
              title="Workover"
            >
              <img src={iconWorkover} alt="Workover" className="block size-[24px]" />
              <span className="text-xs text-gray-700">{totalJobCounts.workover}</span>
            </button>

            {/* A/L Installation Icon */}
            <button
              onClick={() => toggleJobType('installation')}
              className={`flex items-center gap-1.5 relative shrink-0 transition-opacity ${selectedJobTypes.includes('installation') || selectedJobTypes.length === 0 ? 'opacity-100' : 'opacity-40'}`}
              title="A/L Installation"
            >
              <img src={iconInstallation} alt="Installation" className="block size-[24px]" />
              <span className="text-xs text-gray-700">{totalJobCounts.installation}</span>
            </button>

            {/* Initial Com Icon */}
            <button
              onClick={() => toggleJobType('initial-com')}
              className={`flex items-center gap-1.5 relative shrink-0 transition-opacity ${selectedJobTypes.includes('initial-com') || selectedJobTypes.length === 0 ? 'opacity-100' : 'opacity-40'}`}
              title="Initial Com"
            >
              <img src={iconInitialCom} alt="Initial Com" className="block size-[24px]" />
              <span className="text-xs text-gray-700">{totalJobCounts['initial-com']}</span>
            </button>

            {/* Normal Icon */}
            <button
              onClick={() => toggleJobType('normal')}
              className={`flex items-center gap-1.5 relative shrink-0 transition-opacity ${selectedJobTypes.includes('normal') || selectedJobTypes.length === 0 ? 'opacity-100' : 'opacity-40'}`}
              title="Normal"
            >
              <img src={iconNormal} alt="Normal" className="block size-[24px]" />
              <span className="text-xs text-gray-700">{totalJobCounts.normal}</span>
            </button>
          </div>
        </div>

        {/* Middle - Total Stats */}
        <div className="flex items-center gap-6 text-sm text-gray-600">
          <div>Total Rigs: {totalRigs}</div>
          <div>Total Jobs: {totalJobs}</div>
          {changesCount > 0 && (
            <div className="flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-200 rounded-lg">
              <span className="text-blue-700">Changes:</span>
              <span className="text-blue-900 font-medium">{changesCount}</span>
            </div>
          )}
        </div>

        {/* Right Side - Save/Undo Buttons */}
        <div className="box-border content-stretch flex gap-[8px] items-center px-0 py-0 relative shrink-0">
          {/* Undo Button */}
          <button
            onClick={onUndo}
            disabled={changesCount === 0}
            className={`bg-gray-100 box-border content-stretch flex gap-[8px] h-[40px] items-center px-[18px] py-[10px] relative rounded-[10px] shrink-0 w-[99px] transition-all ${changesCount > 0 ? 'opacity-100 cursor-pointer' : 'opacity-50 cursor-not-allowed'}`}
          >
            <div aria-hidden="true" className="absolute border-2 border-gray-200 border-solid inset-0 pointer-events-none rounded-[10px]" />
            <div className="relative shrink-0 size-[16px]">
              <div className="absolute inset-[29.17%_62.5%_45.83%_12.5%]">
                <div className="absolute inset-[-16.67%]" style={{ "--stroke-0": "rgba(153, 162, 184, 1)" } as React.CSSProperties}>
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
                    <path d={svgPaths.p59eee40} stroke="var(--stroke-0, #99A2B8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                  </svg>
                </div>
              </div>
              <div className="absolute inset-[33.33%_12.5%_29.17%_12.5%]">
                <div className="absolute inset-[-11.11%_-5.56%]" style={{ "--stroke-0": "rgba(153, 162, 184, 1)" } as React.CSSProperties}>
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 8">
                    <path d={svgPaths.p2fb2fd00} stroke="var(--stroke-0, #99A2B8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#99a2b8] text-[16px] text-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
              <p className="leading-[24px] whitespace-pre">Undo</p>
            </div>
          </button>

          {/* Save Button */}
          <button 
            onClick={hasUnsavedChanges ? onSave : undefined}
            disabled={!hasUnsavedChanges}
            className={`box-border content-stretch flex gap-[8px] h-[40px] items-center overflow-clip px-[16px] py-[8px] relative rounded-[10px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] shrink-0 w-[98px] transition-all ${hasUnsavedChanges ? 'bg-[#0060a9] hover:bg-[#004d8a] cursor-pointer' : 'bg-gray-100 opacity-50 cursor-not-allowed'}`}
          >
            <div className="relative shrink-0 size-[16px]">
              <div className="absolute inset-[12.5%]">
                <div className="absolute inset-[-5.56%]" style={{ "--stroke-0": hasUnsavedChanges ? "rgba(255, 255, 255, 1)" : "rgba(153, 162, 184, 1)" } as React.CSSProperties}>
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                    <path d={svgPaths.p35f49000} stroke={hasUnsavedChanges ? "white" : "var(--stroke-0, #99A2B8)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                  </svg>
                </div>
              </div>
              <div className="absolute inset-[54.17%_29.17%_12.5%_29.17%]">
                <div className="absolute inset-[-12.5%_-10%]" style={{ "--stroke-0": hasUnsavedChanges ? "rgba(255, 255, 255, 1)" : "rgba(153, 162, 184, 1)" } as React.CSSProperties}>
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 7">
                    <path d={svgPaths.p4a5180} stroke={hasUnsavedChanges ? "white" : "var(--stroke-0, #99A2B8)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                  </svg>
                </div>
              </div>
              <div className="absolute inset-[12.5%_37.5%_66.67%_29.17%]">
                <div className="absolute inset-[-20%_-12.5%]" style={{ "--stroke-0": hasUnsavedChanges ? "rgba(255, 255, 255, 1)" : "rgba(153, 162, 184, 1)" } as React.CSSProperties}>
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 5">
                    <path d={svgPaths.pf21b00} stroke={hasUnsavedChanges ? "white" : "var(--stroke-0, #99A2B8)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                  </svg>
                </div>
              </div>
            </div>
            <div className={`flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-nowrap ${hasUnsavedChanges ? 'text-white' : 'text-[#99a2b8]'}`} style={{ fontVariationSettings: "'wdth' 100" }}>
              <p className="leading-[24px] whitespace-pre">Save</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}