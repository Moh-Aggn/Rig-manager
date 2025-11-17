import { useState } from "react";
import svgPathsExpanded from "../imports/svg-adr73rab0l";
import svgPathsCollapsed from "../imports/svg-65oermx2oe";
import imgImage1 from "figma:asset/abf851c4f424ea471d0f1e935bc1ae57e02703b6.png";

type Page = 'home' | 'activities' | 'calendar' | 'users' | 'profile' | 'settings';

interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  onHistoryClick?: () => void;
}

export function Sidebar({ currentPage, onNavigate, onHistoryClick }: SidebarProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  if (!isExpanded) {
    return <SidebarCollapsed currentPage={currentPage} onNavigate={onNavigate} onToggle={() => setIsExpanded(true)} onHistoryClick={onHistoryClick} />;
  }

  return <SidebarExpanded currentPage={currentPage} onNavigate={onNavigate} onToggle={() => setIsExpanded(false)} onHistoryClick={onHistoryClick} />;
}

interface SidebarComponentProps extends SidebarProps {
  onToggle: () => void;
}

function SidebarExpanded({ currentPage, onNavigate, onToggle, onHistoryClick }: SidebarComponentProps) {
  const svgPaths = svgPathsExpanded;

  return (
    <div className="bg-white relative h-full w-[220px] flex-shrink-0" data-name="Aside">
      <div className="flex flex-col items-center size-full">
        <div className="box-border content-stretch flex flex-col items-center pl-0 pr-[0.667px] py-0 relative size-full">
          {/* Header with Logo and Username */}
          <div className="content-stretch flex gap-[10px] h-[80px] items-center relative shrink-0 w-full">
            <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0 size-[80px]">
              <div className="relative shrink-0 size-[60px]" data-name="image 1">
                <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage1} />
              </div>
            </div>
            <div className="content-stretch flex flex-col font-['Roboto:Medium',sans-serif] font-medium gap-[2px] items-start justify-center leading-[normal] relative shrink-0 text-nowrap whitespace-pre">
              <p className="relative shrink-0 text-[#0060a9] text-[16px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                Username
              </p>
              <p className="opacity-40 relative shrink-0 text-[#141b34] text-[14px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                Admin
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="flex items-center justify-center relative shrink-0">
            <div className="flex-none rotate-[180deg]">
              <div className="h-0 relative w-[206px]">
                <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 206 1">
                    <line stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" x1="0.5" x2="205.5" y1="0.5" y2="0.5" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="basis-0 content-stretch flex flex-col gap-[8px] grow items-start min-h-px min-w-px relative shrink-0 w-[220px]" data-name="Nav">
            {/* Home Button */}
            <button 
              onClick={() => onNavigate('home')}
              className={`h-[56px] relative rounded-[14px] shrink-0 w-full cursor-pointer hover:bg-gray-50 transition-colors ${currentPage === 'home' ? 'bg-blue-50' : ''}`} 
              data-name="Button"
            >
              <div className="flex flex-row items-center size-full">
                <div className="box-border content-stretch flex gap-[8px] h-[56px] items-center px-[16px] py-0 relative w-full">
                  <div className="relative shrink-0 size-[24px]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                      <g>
                        <path d={svgPaths.p2bbf6680} stroke={currentPage === 'home' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                        <path d={svgPaths.p28601a80} stroke={currentPage === 'home' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      </g>
                    </svg>
                  </div>
                  <div className={`flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-nowrap`} style={{ fontVariationSettings: "'wdth' 100", color: currentPage === 'home' ? '#0060a9' : '#99a1af' }}>
                    <p className="leading-[24px] whitespace-pre">Home</p>
                  </div>
                  {currentPage === 'home' && (
                    <div className="absolute bg-[#0060a9] h-[32px] left-0 rounded-br-[2.23696e+07px] rounded-tr-[2.23696e+07px] top-[12px] w-[4px]" data-name="Background" />
                  )}
                </div>
              </div>
            </button>

            {/* Activities Button */}
            <button 
              onClick={() => onNavigate('activities')}
              className={`h-[56px] relative rounded-[14px] shrink-0 w-full cursor-pointer hover:bg-gray-50 transition-colors ${currentPage === 'activities' ? 'bg-blue-50' : ''}`} 
              data-name="Button"
            >
              <div className="flex flex-row items-center size-full">
                <div className="box-border content-stretch flex gap-[8px] h-[56px] items-center px-[16px] py-0 relative w-full">
                  <div className="relative shrink-0 size-[24px]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                      <g>
                        <path d={svgPaths.pdb17300} stroke={currentPage === 'activities' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                        <path d={svgPaths.p2f6e8c0} stroke={currentPage === 'activities' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                        <path d={svgPaths.p32c0b4c0} stroke={currentPage === 'activities' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      </g>
                    </svg>
                  </div>
                  <div className={`flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-nowrap`} style={{ fontVariationSettings: "'wdth' 100", color: currentPage === 'activities' ? '#0060a9' : '#99a1af' }}>
                    <p className="leading-[24px] whitespace-pre">Activities</p>
                  </div>
                  {currentPage === 'activities' && (
                    <div className="absolute bg-[#0060a9] h-[32px] left-0 rounded-br-[2.23696e+07px] rounded-tr-[2.23696e+07px] top-[12px] w-[4px]" data-name="Background" />
                  )}
                </div>
              </div>
            </button>

            {/* Calendar Button (was labeled "Home") */}
            <button 
              onClick={() => onNavigate('calendar')}
              className={`h-[56px] relative rounded-[14px] shrink-0 w-full cursor-pointer hover:bg-gray-50 transition-colors ${currentPage === 'calendar' ? 'bg-blue-50' : ''}`}
            >
              <div className="flex flex-row items-center size-full">
                <div className="box-border content-stretch flex gap-[8px] h-[56px] items-center px-[16px] py-0 relative w-full">
                  <div className="relative shrink-0 size-[24px]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                      <g>
                        <path d={svgPaths.pace200} stroke={currentPage === 'calendar' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                        <path d={svgPaths.p2d59bff0} stroke={currentPage === 'calendar' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                        <path d={svgPaths.p163b1640} stroke={currentPage === 'calendar' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      </g>
                    </svg>
                  </div>
                  <div className={`flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-nowrap`} style={{ fontVariationSettings: "'wdth' 100", color: currentPage === 'calendar' ? '#0060a9' : '#99a1af' }}>
                    <p className="leading-[24px] whitespace-pre">Reports</p>
                  </div>
                  {currentPage === 'calendar' && (
                    <div className="absolute bg-[#0060a9] h-[32px] left-0 rounded-br-[2.23696e+07px] rounded-tr-[2.23696e+07px] top-[12px] w-[4px]" data-name="Background" />
                  )}
                </div>
              </div>
            </button>

            {/* Calendar Button (second one with calendar icon) */}
            <button 
              onClick={() => onNavigate('calendar')}
              className={`h-[56px] relative rounded-[14px] shrink-0 w-full cursor-pointer hover:bg-gray-50 transition-colors ${currentPage === 'calendar' ? 'bg-blue-50' : ''}`}
            >
              <div className="flex flex-row items-center size-full">
                <div className="box-border content-stretch flex gap-[8px] h-[56px] items-center px-[16px] py-0 relative w-full">
                  <div className="relative shrink-0 size-[24px]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                      <g>
                        <path d="M8 2V6" stroke={currentPage === 'calendar' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                        <path d="M16 2V6" stroke={currentPage === 'calendar' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                        <path d={svgPaths.p32f12c00} stroke={currentPage === 'calendar' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                        <path d="M3 10H21" stroke={currentPage === 'calendar' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      </g>
                    </svg>
                  </div>
                  <div className={`flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-nowrap`} style={{ fontVariationSettings: "'wdth' 100", color: currentPage === 'calendar' ? '#0060a9' : '#99a1af' }}>
                    <p className="leading-[24px] whitespace-pre">Calendar</p>
                  </div>
                  {currentPage === 'calendar' && (
                    <div className="absolute bg-[#0060a9] h-[32px] left-0 rounded-br-[2.23696e+07px] rounded-tr-[2.23696e+07px] top-[12px] w-[4px]" data-name="Background" />
                  )}
                </div>
              </div>
            </button>

            {/* Users Button */}
            <button 
              onClick={() => onNavigate('users')}
              className={`h-[56px] relative rounded-[14px] shrink-0 w-full cursor-pointer hover:bg-gray-50 transition-colors ${currentPage === 'users' ? 'bg-blue-50' : ''}`}
            >
              <div className="flex flex-row items-center size-full">
                <div className="box-border content-stretch flex gap-[8px] h-[56px] items-center px-[16px] py-0 relative w-full">
                  <div className="relative shrink-0 size-[24px]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                      <g>
                        <path d={svgPaths.p1d820380} stroke={currentPage === 'users' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                        <path d={svgPaths.p27451300} stroke={currentPage === 'users' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                        <path d={svgPaths.p2981fe00} stroke={currentPage === 'users' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                        <path d={svgPaths.p161d4800} stroke={currentPage === 'users' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      </g>
                    </svg>
                  </div>
                  <div className={`flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-nowrap`} style={{ fontVariationSettings: "'wdth' 100", color: currentPage === 'users' ? '#0060a9' : '#99a1af' }}>
                    <p className="leading-[24px] whitespace-pre">Users</p>
                  </div>
                  {currentPage === 'users' && (
                    <div className="absolute bg-[#0060a9] h-[32px] left-0 rounded-br-[2.23696e+07px] rounded-tr-[2.23696e+07px] top-[12px] w-[4px]" data-name="Background" />
                  )}
                </div>
              </div>
            </button>
          </div>

          {/* Spacer */}
          <div className="h-px shrink-0 w-[80px]" />

          {/* Bottom Navigation */}
          <div className="basis-0 content-stretch flex flex-col grow items-start justify-end min-h-px min-w-px relative shrink-0 w-[220px]">
            {/* Profile */}
            <button 
              onClick={() => onNavigate('profile')}
              className={`h-[56px] relative rounded-[14px] shrink-0 w-full cursor-pointer hover:bg-gray-50 transition-colors ${currentPage === 'profile' ? 'bg-blue-50' : ''}`}
            >
              <div className="flex flex-row items-center size-full">
                <div className="box-border content-stretch flex gap-[8px] h-[56px] items-center px-[16px] py-0 relative w-full">
                  <div className="overflow-clip relative shrink-0 size-[24px]">
                    <div className="absolute inset-[4.17%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
                        <g>
                          <path clipRule="evenodd" d={svgPaths.p387a8400} fill={currentPage === 'profile' ? "var(--fill-0, #0060A9)" : "var(--fill-0, #99A1AF)"} fillRule="evenodd" />
                          <path clipRule="evenodd" d={svgPaths.p9863980} fill={currentPage === 'profile' ? "var(--fill-0, #0060A9)" : "var(--fill-0, #99A1AF)"} fillRule="evenodd" />
                        </g>
                      </svg>
                    </div>
                  </div>
                  <div className={`flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-nowrap`} style={{ fontVariationSettings: "'wdth' 100", color: currentPage === 'profile' ? '#0060a9' : '#99a1af' }}>
                    <p className="leading-[24px] whitespace-pre">Profile</p>
                  </div>
                  {currentPage === 'profile' && (
                    <div className="absolute bg-[#0060a9] h-[32px] left-0 rounded-br-[2.23696e+07px] rounded-tr-[2.23696e+07px] top-[12px] w-[4px]" data-name="Background" />
                  )}
                </div>
              </div>
            </button>

            {/* Settings */}
            <button 
              onClick={() => onNavigate('settings')}
              className={`h-[56px] relative rounded-[14px] shrink-0 w-full cursor-pointer hover:bg-gray-50 transition-colors ${currentPage === 'settings' ? 'bg-blue-50' : ''}`}
            >
              <div className="flex flex-row items-center size-full">
                <div className="box-border content-stretch flex gap-[8px] h-[56px] items-center px-[16px] py-0 relative w-full">
                  <div className="relative shrink-0 size-[24px]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                      <g>
                        <path d={svgPaths.p169dda00} stroke={currentPage === 'settings' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                        <path d={svgPaths.p3cccb600} stroke={currentPage === 'settings' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      </g>
                    </svg>
                  </div>
                  <div className={`flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-nowrap`} style={{ fontVariationSettings: "'wdth' 100", color: currentPage === 'settings' ? '#0060a9' : '#99a1af' }}>
                    <p className="leading-[24px] whitespace-pre">Settings</p>
                  </div>
                  {currentPage === 'settings' && (
                    <div className="absolute bg-[#0060a9] h-[32px] left-0 rounded-br-[2.23696e+07px] rounded-tr-[2.23696e+07px] top-[12px] w-[4px]" data-name="Background" />
                  )}
                </div>
              </div>
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center justify-center relative shrink-0">
            <div className="flex-none rotate-[180deg]">
              <div className="h-0 relative w-[206px]">
                <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 206 1">
                    <line stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" x1="0.5" x2="205.5" y1="0.5" y2="0.5" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Toggle Button */}
          <div className="flex items-center justify-center relative shrink-0 w-full">
            <div className="flex-none rotate-[180deg] scale-y-[-100%] w-full">
              <button 
                onClick={onToggle}
                className="content-stretch flex flex-col gap-[10px] h-[56px] items-center justify-center relative w-full hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <div className="h-[17.25px] relative shrink-0 w-[21px]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 18">
                    <path d={svgPaths.p1d6ade00} fill="var(--fill-0, #5B5B5B)" fillOpacity="0.64" />
                  </svg>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[0px_0.667px_0px_0px] border-gray-200 border-solid inset-0 pointer-events-none shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function SidebarCollapsed({ currentPage, onNavigate, onToggle, onHistoryClick }: SidebarComponentProps) {
  const svgPaths = svgPathsCollapsed;

  return (
    <div className="bg-white relative h-full w-[80px] flex-shrink-0" data-name="Aside">
      <div className="flex flex-col items-center size-full">
        <div className="box-border content-stretch flex flex-col items-center pl-0 pr-[0.667px] py-0 relative size-full">
          {/* Logo Only */}
          <div className="content-stretch flex gap-[10px] h-[80px] items-center justify-center relative shrink-0 w-[79px]">
            <div className="relative shrink-0 size-[60px]" data-name="image 1">
              <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage1} />
            </div>
          </div>

          {/* Divider */}
          <div className="flex h-[calc(1px*((var(--transform-inner-width)*0.0018489568028599024)+(var(--transform-inner-height)*0.9999979138374329)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*0.0020358352921903133)+(var(--transform-inner-width)*0.9999982714653015)))]" style={{ "--transform-inner-width": "59.796875", "--transform-inner-height": "0" } as React.CSSProperties}>
            <div className="flex-none rotate-[179.894deg]">
              <div className="h-0 relative w-[59.811px]">
                <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 1">
                    <line stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" x1="0.5" x2="59.3114" y1="0.5" y2="0.5" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Icons */}
          <div className="basis-0 content-stretch flex flex-col gap-[8px] grow items-start min-h-px min-w-px relative shrink-0">
            {/* Home */}
            <button 
              onClick={() => onNavigate('home')}
              className={`content-stretch flex items-center justify-center relative rounded-[14px] shrink-0 size-[56px] cursor-pointer hover:bg-gray-50 transition-colors ${currentPage === 'home' ? 'bg-blue-50' : ''}`}
            >
              <div className="relative shrink-0 size-[24px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                  <g>
                    <path d={svgPaths.p2bbf6680} stroke={currentPage === 'home' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <path d={svgPaths.p28601a80} stroke={currentPage === 'home' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </g>
                </svg>
              </div>
              {currentPage === 'home' && (
                <div className="absolute bg-[#0060a9] h-[32px] left-0 rounded-br-[2.23696e+07px] rounded-tr-[2.23696e+07px] top-[12px] w-[4px]" />
              )}
            </button>

            {/* Activities (Active) */}
            <div className="bg-blue-50 content-stretch flex items-center justify-center relative rounded-[14px] shrink-0 size-[56px]">
              <div className="relative shrink-0 size-[24px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                  <g>
                    <path d={svgPaths.pdb17300} stroke="var(--stroke-0, #0060A9)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <path d={svgPaths.p2f6e8c0} stroke="var(--stroke-0, #0060A9)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <path d={svgPaths.p32c0b4c0} stroke="var(--stroke-0, #0060A9)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </g>
                </svg>
              </div>
              <div className="absolute bg-[#0060a9] h-[32px] left-0 rounded-br-[2.23696e+07px] rounded-tr-[2.23696e+07px] top-[12px] w-[4px]" />
            </div>

            {/* Reports */}
            <button 
              onClick={() => onNavigate('calendar')}
              className={`content-stretch flex items-center justify-center relative rounded-[14px] shrink-0 size-[56px] cursor-pointer hover:bg-gray-50 transition-colors ${currentPage === 'calendar' ? 'bg-blue-50' : ''}`}
            >
              <div className="relative shrink-0 size-[24px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                  <g>
                    <path d={svgPaths.pace200} stroke={currentPage === 'calendar' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <path d={svgPaths.p2d59bff0} stroke={currentPage === 'calendar' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <path d={svgPaths.p163b1640} stroke={currentPage === 'calendar' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </g>
                </svg>
              </div>
              {currentPage === 'calendar' && (
                <div className="absolute bg-[#0060a9] h-[32px] left-0 rounded-br-[2.23696e+07px] rounded-tr-[2.23696e+07px] top-[12px] w-[4px]" />
              )}
            </button>

            {/* Calendar */}
            <button 
              onClick={() => onNavigate('calendar')}
              className={`content-stretch flex items-center justify-center relative rounded-[14px] shrink-0 size-[56px] cursor-pointer hover:bg-gray-50 transition-colors ${currentPage === 'calendar' ? 'bg-blue-50' : ''}`}
            >
              <div className="relative shrink-0 size-[24px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                  <g>
                    <path d="M8 2V6" stroke={currentPage === 'calendar' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <path d="M16 2V6" stroke={currentPage === 'calendar' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <path d={svgPaths.p32f12c00} stroke={currentPage === 'calendar' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <path d="M3 10H21" stroke={currentPage === 'calendar' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </g>
                </svg>
              </div>
              {currentPage === 'calendar' && (
                <div className="absolute bg-[#0060a9] h-[32px] left-0 rounded-br-[2.23696e+07px] rounded-tr-[2.23696e+07px] top-[12px] w-[4px]" />
              )}
            </button>

            {/* Users */}
            <button 
              onClick={() => onNavigate('users')}
              className={`content-stretch flex items-center justify-center relative rounded-[14px] shrink-0 size-[56px] cursor-pointer hover:bg-gray-50 transition-colors ${currentPage === 'users' ? 'bg-blue-50' : ''}`}
            >
              <div className="relative shrink-0 size-[24px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                  <g>
                    <path d={svgPaths.p1d820380} stroke={currentPage === 'users' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <path d={svgPaths.p27451300} stroke={currentPage === 'users' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <path d={svgPaths.p2981fe00} stroke={currentPage === 'users' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <path d={svgPaths.p161d4800} stroke={currentPage === 'users' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </g>
                </svg>
              </div>
              {currentPage === 'users' && (
                <div className="absolute bg-[#0060a9] h-[32px] left-0 rounded-br-[2.23696e+07px] rounded-tr-[2.23696e+07px] top-[12px] w-[4px]" />
              )}
            </button>
          </div>

          {/* Spacer */}
          <div className="h-px shrink-0 w-[80px]" />

          {/* Bottom Icons */}
          <div className="basis-0 content-stretch flex flex-col grow items-center justify-end min-h-px min-w-px relative shrink-0 w-full">
            {/* Profile */}
            <button 
              onClick={() => onNavigate('profile')}
              className={`content-stretch flex items-center justify-center relative rounded-[14px] shrink-0 size-[56px] cursor-pointer hover:bg-gray-50 transition-colors ${currentPage === 'profile' ? 'bg-blue-50' : ''}`}
            >
              <div className="overflow-clip relative shrink-0 size-[24px]">
                <div className="absolute inset-[4.17%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
                    <g>
                      <path clipRule="evenodd" d={svgPaths.p387a8400} fill={currentPage === 'profile' ? "var(--fill-0, #0060A9)" : "var(--fill-0, #99A1AF)"} fillRule="evenodd" />
                      <path clipRule="evenodd" d={svgPaths.p9863980} fill={currentPage === 'profile' ? "var(--fill-0, #0060A9)" : "var(--fill-0, #99A1AF)"} fillRule="evenodd" />
                    </g>
                  </svg>
                </div>
              </div>
              {currentPage === 'profile' && (
                <div className="absolute bg-[#0060a9] h-[32px] left-0 rounded-br-[2.23696e+07px] rounded-tr-[2.23696e+07px] top-[12px] w-[4px]" />
              )}
            </button>

            {/* Settings */}
            <button 
              onClick={() => onNavigate('settings')}
              className={`content-stretch flex items-center justify-center relative rounded-[14px] shrink-0 size-[56px] cursor-pointer hover:bg-gray-50 transition-colors ${currentPage === 'settings' ? 'bg-blue-50' : ''}`}
            >
              <div className="relative shrink-0 size-[24px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                  <g>
                    <path d={svgPaths.p169dda00} stroke={currentPage === 'settings' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <path d={svgPaths.p3cccb600} stroke={currentPage === 'settings' ? "var(--stroke-0, #0060A9)" : "var(--stroke-0, #99A1AF)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </g>
                </svg>
              </div>
              {currentPage === 'settings' && (
                <div className="absolute bg-[#0060a9] h-[32px] left-0 rounded-br-[2.23696e+07px] rounded-tr-[2.23696e+07px] top-[12px] w-[4px]" />
              )}
            </button>
          </div>

          {/* Divider */}
          <div className="flex h-[calc(1px*((var(--transform-inner-width)*0.0018489568028599024)+(var(--transform-inner-height)*0.9999979138374329)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*0.0020358352921903133)+(var(--transform-inner-width)*0.9999982714653015)))]" style={{ "--transform-inner-width": "59.796875", "--transform-inner-height": "0" } as React.CSSProperties}>
            <div className="flex-none rotate-[179.894deg]">
              <div className="h-0 relative w-[59.811px]">
                <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 1">
                    <line stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" x1="0.5" x2="59.3114" y1="0.5" y2="0.5" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Toggle Button */}
          <button 
            onClick={onToggle}
            className="relative shrink-0 size-[56px] hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 56 56">
              <g>
                <path d={svgPaths.p3a241600} fill="var(--fill-0, #5B5B5B)" fillOpacity="0.64" />
              </g>
            </svg>
          </button>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[0px_0.667px_0px_0px] border-gray-200 border-solid inset-0 pointer-events-none shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
    </div>
  );
}