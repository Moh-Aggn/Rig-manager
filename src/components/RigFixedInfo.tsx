import svgPaths from "../imports/svg-yl5qytefa3";
import { MapPin } from "lucide-react";

interface RigFixedInfoProps {
  rigName: string;
  team: string;
  group: string;
  hp: string;
  dateFrom: string;
  dateTo: string;
  days: string;
  onViewMap?: () => void;
}

export function RigFixedInfo({ rigName, team, group, hp, dateFrom, dateTo, days, onViewMap }: RigFixedInfoProps) {
  return (
    <div className="bg-white relative h-[322.33px] w-[171px] flex-shrink-0" data-name="rig fixed part">
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0px_0.667px_0px_0px] border-solid inset-0 pointer-events-none" />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col items-start justify-between pl-[16px] pr-[16.667px] py-[20px] relative size-full">
          {/* Top Section */}
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Container">
            {/* Rig Name with View Map Icon */}
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
              <div className="flex flex-col font-['Roboto:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#1d293d] text-[18px] tracking-[0.45px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                <p className="leading-[28px]">{rigName}</p>
              </div>
              <button 
                onClick={onViewMap}
                className="p-1.5 hover:bg-gray-100 rounded-md transition-colors group"
                title="View Rig Map"
              >
                <MapPin className="w-4 h-4 text-gray-500 group-hover:text-[#0060a9] transition-colors" />
              </button>
            </div>

            {/* Info Section */}
            <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Container">
              {/* Team */}
              <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
                <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Container">
                  <div className="relative shrink-0 size-[14px]" data-name="fluent:people-team-28-regular">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                      <path d={svgPaths.p8e1a6e0} fill="var(--fill-0, #616161)" />
                    </svg>
                  </div>
                  <div className="flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#616161] text-[12px] text-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
                    <p className="leading-[16px] whitespace-pre">Team</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
                  <div className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#1d293d] text-[12px] text-nowrap text-right" style={{ fontVariationSettings: "'wdth' 100" }}>
                    <p className="leading-[16px] whitespace-pre">{team}</p>
                  </div>
                </div>
              </div>

              {/* Group */}
              <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
                <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Container">
                  <div className="relative shrink-0 size-[14px]" data-name="ri:group-3-line">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                      <path d={svgPaths.p19f0ab00} fill="var(--fill-0, #616161)" />
                    </svg>
                  </div>
                  <div className="flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#616161] text-[12px] text-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
                    <p className="leading-[16px] whitespace-pre">Group</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
                  <div className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#1d293d] text-[12px] text-nowrap text-right" style={{ fontVariationSettings: "'wdth' 100" }}>
                    <p className="leading-[16px] whitespace-pre">{group}</p>
                  </div>
                </div>
              </div>

              {/* HP */}
              <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
                <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative self-stretch shrink-0" data-name="Container">
                  <div className="flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#616161] text-[12px] text-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
                    <p className="leading-[16px] whitespace-pre">HP</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
                  <div className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#00d492] text-[12px] text-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
                    <p className="leading-[16px] whitespace-pre">{hp}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section - Dates */}
          <div className="box-border content-stretch flex flex-col gap-[4px] items-start pb-0 pt-[16px] px-0 relative shrink-0 w-full" data-name="HorizontalBorder">
            <div aria-hidden="true" className="absolute border-[#616161] border-[0.667px_0px_0px] border-solid inset-0 pointer-events-none" />
            
            {/* From */}
            <div className="content-stretch flex gap-[8px] h-[16px] items-center relative shrink-0 w-full" data-name="Container">
              <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0">
                <div className="relative shrink-0 size-[14px]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                    <path d="M4.66667 1.16667V3.5" stroke="var(--stroke-0, #616161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
                    <path d="M9.33333 1.16667V3.5" stroke="var(--stroke-0, #616161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
                    <path d={svgPaths.p24a2b500} stroke="var(--stroke-0, #616161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
                    <path d="M1.75 5.83333H12.25" stroke="var(--stroke-0, #616161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
                  </svg>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[40px]" data-name="Container">
                  <div className="flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#616161] text-[12px] text-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
                    <p className="leading-[16px] whitespace-pre">From</p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                <div className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#161616] text-[12px] text-nowrap text-right" style={{ fontVariationSettings: "'wdth' 100" }}>
                  <p className="leading-[16px] whitespace-pre">{dateFrom}</p>
                </div>
              </div>
            </div>

            {/* To */}
            <div className="content-stretch flex gap-[8px] h-[16px] items-center relative shrink-0 w-full" data-name="Container">
              <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0">
                <div className="relative shrink-0 size-[14px]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                    <path d="M4.66667 1.16667V3.5" stroke="var(--stroke-0, #616161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
                    <path d="M9.33333 1.16667V3.5" stroke="var(--stroke-0, #616161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
                    <path d={svgPaths.p24a2b500} stroke="var(--stroke-0, #616161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
                    <path d="M1.75 5.83333H12.25" stroke="var(--stroke-0, #616161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
                  </svg>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[40px]" data-name="Container">
                  <div className="flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#616161] text-[12px] text-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
                    <p className="leading-[16px] whitespace-pre">To</p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                <div className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#161616] text-[12px] text-nowrap text-right" style={{ fontVariationSettings: "'wdth' 100" }}>
                  <p className="leading-[16px] whitespace-pre">{dateTo}</p>
                </div>
              </div>
            </div>

            {/* Days */}
            <div className="content-stretch flex gap-[8px] h-[16px] items-center relative shrink-0 w-full" data-name="Container">
              <div className="basis-0 content-stretch flex gap-[4px] grow items-center min-h-px min-w-px relative shrink-0">
                <div className="relative shrink-0 size-[14px]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                    <path d="M7 3.5V7L9.33333 8.16667" stroke="var(--stroke-0, #616161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
                    <path d={svgPaths.pc012c00} stroke="var(--stroke-0, #616161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
                  </svg>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[40px]" data-name="Container">
                  <div className="flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#616161] text-[12px] text-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
                    <p className="leading-[16px] whitespace-pre">Days</p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                <div className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#0e6027] text-[12px] text-nowrap text-right" style={{ fontVariationSettings: "'wdth' 100" }}>
                  <p className="leading-[16px] whitespace-pre">{days}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}