import { useState, useMemo } from "react";
import { Sidebar } from "./components/Sidebar";
import { Toolbar } from "./components/Toolbar";
import { RigRow } from "./components/RigRow";
import { rigData as initialRigData, RigData } from "./data/rigData";
import { HistoryPanel } from "./components/HistoryPanel";
import { MapPanel } from "./components/MapPanel";
import { BottomBar } from "./components/BottomBar";

type Page = 'home' | 'activities' | 'calendar' | 'users' | 'profile' | 'settings';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('activities');
  const [rigData, setRigData] = useState<RigData[]>(initialRigData);
  const [filteredRigData, setFilteredRigData] = useState<RigData[]>(initialRigData);
  const [currentView, setCurrentView] = useState<'grid' | 'kanban'>('kanban');
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedJobTypes, setSelectedJobTypes] = useState<string[]>([]);
  const [isHistoryPanelOpen, setIsHistoryPanelOpen] = useState(false);
  const [isMapPanelOpen, setIsMapPanelOpen] = useState(false);
  const [selectedRigForMap, setSelectedRigForMap] = useState<string>("");

  // New simplified drag and drop state
  const [dragState, setDragState] = useState<{
    jobId: string;
    rigName: string;
    sourceIndex: number;
  } | null>(null);
  
  const [dropTarget, setDropTarget] = useState<{
    rigName: string;
    index: number;
  } | null>(null);

  // Card selection state for click-to-move feature
  const [selectedCard, setSelectedCard] = useState<{
    jobId: string;
    rigName: string;
    jobNumber: string;
    wellName: string;
  } | null>(null);

  // Move mode state - true when user clicks "Move" button
  const [isMoveMode, setIsMoveMode] = useState(false);

  // Active drop position state (when user clicks between cards)
  const [activeDropPosition, setActiveDropPosition] = useState<{
    rigName: string;
    index: number;
  } | null>(null);

  // Track unsaved changes
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  // History stack for undo functionality
  const [historyStack, setHistoryStack] = useState<RigData[][]>([]);

  // Function to update job numbers based on position within a rig
  const updateJobNumbers = (rigs: RigData[]) => {
    return rigs.map(rig => ({
      ...rig,
      jobs: rig.jobs.map((job, index) => ({
        ...job,
        jobNumber: `#${String(index + 1).padStart(2, '0')}`
      }))
    }));
  };

  // Apply filters and search
  const applyFilters = (rigs: RigData[], search: string, types: string[]) => {
    let filtered = rigs.map(rig => ({
      ...rig,
      jobs: rig.jobs.filter(job => {
        // Apply search filter
        const matchesSearch = !search || 
          job.wellName.toLowerCase().includes(search.toLowerCase()) ||
          job.jobNumber.toLowerCase().includes(search.toLowerCase()) ||
          job.jobType.toLowerCase().includes(search.toLowerCase()) ||
          job.producer.toLowerCase().includes(search.toLowerCase());

        // Apply job type filter
        const matchesType = types.length === 0 || types.includes(job.iconType);

        return matchesSearch && matchesType;
      })
    }));

    setFilteredRigData(filtered);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    applyFilters(rigData, query, selectedJobTypes);
  };

  const handleJobTypeFilter = (types: string[]) => {
    setSelectedJobTypes(types);
    applyFilters(rigData, searchQuery, types);
  };

  // New drag and drop handlers
  const handleDragStart = (jobId: string, rigName: string, sourceIndex: number) => {
    setDragState({ jobId, rigName, sourceIndex });
  };

  const handleDragEnd = () => {
    setDragState(null);
    setDropTarget(null);
  };

  const handleDragOverDropZone = (rigName: string, index: number) => {
    if (!dragState) return;
    setDropTarget({ rigName, index });
  };

  const handleDrop = (targetRigName: string, dropIndex: number) => {
    if (!dragState) {
      setDragState(null);
      setDropTarget(null);
      return;
    }

    const { jobId, rigName: sourceRigName, sourceIndex } = dragState;

    // Find source and target rigs
    const sourceRigIndex = rigData.findIndex(r => r.rigName === sourceRigName);
    const targetRigIndex = rigData.findIndex(r => r.rigName === targetRigName);
    
    if (sourceRigIndex === -1 || targetRigIndex === -1) {
      setDragState(null);
      setDropTarget(null);
      return;
    }

    const sourceRig = rigData[sourceRigIndex];
    const jobIndex = sourceRig.jobs.findIndex(job => job.id === jobId);
    
    if (jobIndex === -1) {
      setDragState(null);
      setDropTarget(null);
      return;
    }

    // Save current state to history before making changes
    setHistoryStack(prev => [...prev, JSON.parse(JSON.stringify(rigData))]);

    const newRigData = [...rigData];

    if (sourceRigName === targetRigName) {
      // Moving within the same rig
      let targetIndex = dropIndex;
      
      // If dropping after the source position, we need to adjust
      if (sourceIndex < dropIndex) {
        targetIndex = dropIndex - 1;
      }

      // Don't do anything if dropping in the same position
      if (jobIndex === targetIndex) {
        setDragState(null);
        setDropTarget(null);
        return;
      }

      // Reorder jobs within the same rig
      const newJobs = [...sourceRig.jobs];
      const [draggedJob] = newJobs.splice(jobIndex, 1);
      newJobs.splice(targetIndex, 0, draggedJob);

      newRigData[sourceRigIndex] = {
        ...sourceRig,
        jobs: newJobs
      };
    } else {
      // Moving between different rigs
      const draggedJob = sourceRig.jobs[jobIndex];
      
      // Remove from source rig
      const sourceJobs = [...sourceRig.jobs];
      sourceJobs.splice(jobIndex, 1);
      newRigData[sourceRigIndex] = {
        ...sourceRig,
        jobs: sourceJobs
      };

      // Add to target rig
      const targetRig = rigData[targetRigIndex];
      const targetJobs = [...targetRig.jobs];
      targetJobs.splice(dropIndex, 0, draggedJob);
      newRigData[targetRigIndex] = {
        ...targetRig,
        jobs: targetJobs
      };
    }

    // Update job numbers based on new positions
    const reorderedRigData = updateJobNumbers(newRigData);
    setRigData(reorderedRigData);
    applyFilters(reorderedRigData, searchQuery, selectedJobTypes);
    
    // Mark as having unsaved changes
    setHasUnsavedChanges(true);
    
    setDragState(null);
    setDropTarget(null);
  };

  // Click-to-move handlers
  const handleCardSelect = (jobId: string, rigName: string, jobNumber: string, wellName: string) => {
    setSelectedCard({ jobId, rigName, jobNumber, wellName });
    setIsMoveMode(false); // Reset move mode when selecting a new card
  }

  const handleCardDeselect = () => {
    setSelectedCard(null);
    setIsMoveMode(false);
    setActiveDropPosition(null);
  };

  const handleMoveButtonClick = () => {
    setIsMoveMode(true);
  };

  const handleDropZoneClick = (rigName: string, index: number) => {
    if (!selectedCard || !isMoveMode) {
      return;
    }
    setActiveDropPosition({ rigName, index });
  };

  const handleCancelMove = () => {
    setActiveDropPosition(null);
  };

  const handleMoveToPosition = (targetRigName: string, targetIndex: number) => {
    if (!selectedCard || !isMoveMode) {
      return;
    }

    const { jobId, rigName: sourceRigName } = selectedCard;

    // Find source and target rigs
    const sourceRigIndex = rigData.findIndex(r => r.rigName === sourceRigName);
    const targetRigIndex = rigData.findIndex(r => r.rigName === targetRigName);
    
    if (sourceRigIndex === -1 || targetRigIndex === -1) {
      setSelectedCard(null);
      setIsMoveMode(false);
      setActiveDropPosition(null);
      return;
    }

    const sourceRig = rigData[sourceRigIndex];
    const jobIndex = sourceRig.jobs.findIndex(job => job.id === jobId);
    
    if (jobIndex === -1) {
      setSelectedCard(null);
      setIsMoveMode(false);
      setActiveDropPosition(null);
      return;
    }

    // Save current state to history before making changes
    setHistoryStack(prev => [...prev, JSON.parse(JSON.stringify(rigData))]);

    const newRigData = [...rigData];

    if (sourceRigName === targetRigName) {
      // Moving within the same rig
      let finalIndex = targetIndex;
      
      // If moving after the source position, we need to adjust
      if (jobIndex < targetIndex) {
        finalIndex = targetIndex - 1;
      }

      // Don't do anything if moving to the same position
      if (jobIndex === finalIndex) {
        setSelectedCard(null);
        setIsMoveMode(false);
        setActiveDropPosition(null);
        return;
      }

      // Reorder jobs
      const newJobs = [...sourceRig.jobs];
      const [movedJob] = newJobs.splice(jobIndex, 1);
      newJobs.splice(finalIndex, 0, movedJob);

      newRigData[sourceRigIndex] = {
        ...sourceRig,
        jobs: newJobs
      };
    } else {
      // Moving between different rigs
      const movedJob = sourceRig.jobs[jobIndex];
      
      // Remove from source rig
      const sourceJobs = [...sourceRig.jobs];
      sourceJobs.splice(jobIndex, 1);
      newRigData[sourceRigIndex] = {
        ...sourceRig,
        jobs: sourceJobs
      };

      // Add to target rig
      const targetRig = rigData[targetRigIndex];
      const targetJobs = [...targetRig.jobs];
      targetJobs.splice(targetIndex, 0, movedJob);
      newRigData[targetRigIndex] = {
        ...targetRig,
        jobs: targetJobs
      };
    }

    // Update job numbers based on new positions
    const reorderedRigData = updateJobNumbers(newRigData);
    setRigData(reorderedRigData);
    applyFilters(reorderedRigData, searchQuery, selectedJobTypes);
    
    // Mark as having unsaved changes
    setHasUnsavedChanges(true);
    
    setSelectedCard(null);
    setIsMoveMode(false);
    setActiveDropPosition(null);
  };

  // Calculate total job counts by type
  const totalJobCounts = useMemo(() => {
    const counts = {
      workover: 0,
      installation: 0,
      'initial-com': 0 as number,
      normal: 0,
    };

    rigData.forEach(rig => {
      rig.jobs.forEach(job => {
        if (job.iconType === 'workover') counts.workover++;
        else if (job.iconType === 'installation') counts.installation++;
        else if (job.iconType === 'initial-com') counts['initial-com']++;
        else if (job.iconType === 'normal') counts.normal++;
      });
    });

    return counts;
  }, [rigData]);

  // Save handler
  const handleSave = () => {
    // In a real application, this would save to a backend
    console.log('Saving changes...', rigData);
    setHasUnsavedChanges(false);
    // Clear history stack after saving
    setHistoryStack([]);
  };

  // Undo handler
  const handleUndo = () => {
    if (historyStack.length === 0) return;

    // Get the last state from history
    const newHistory = [...historyStack];
    const previousState = newHistory.pop();
    
    if (previousState) {
      setHistoryStack(newHistory);
      setRigData(previousState);
      applyFilters(previousState, searchQuery, selectedJobTypes);
      
      // If no more history, clear unsaved changes flag
      if (newHistory.length === 0) {
        setHasUnsavedChanges(false);
      }
    }
  };

  return (
    <div className="bg-[#e7e7e7] flex h-screen w-screen overflow-hidden">
      {/* Sidebar */}
      <Sidebar 
        currentPage={currentPage} 
        onNavigate={setCurrentPage}
        onHistoryClick={() => setIsHistoryPanelOpen(true)}
      />

      {/* Main Content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {currentPage === 'activities' ? (
          <>
            {/* Toolbar */}
            <div className="p-4 pb-2">
              <Toolbar 
                onSearch={handleSearch}
                onJobTypeFilter={handleJobTypeFilter}
                onViewChange={setCurrentView}
                currentView={currentView}
                onHistoryClick={() => setIsHistoryPanelOpen(true)}
              />
            </div>

            {/* Kanban Board - Multiple Rig Rows */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden">
              <div className="flex flex-col gap-[16px] p-4 pt-2">
                {filteredRigData.map((rig) => (
                  <RigRow
                    key={rig.rigName}
                    rigName={rig.rigName}
                    team={rig.team}
                    group={rig.group}
                    hp={rig.hp}
                    dateFrom={rig.dateFrom}
                    dateTo={rig.dateTo}
                    days={rig.days}
                    jobs={rig.jobs}
                    dragState={dragState}
                    dropTarget={dropTarget}
                    onDragStart={handleDragStart}
                    onDragEnd={handleDragEnd}
                    onDragOverDropZone={handleDragOverDropZone}
                    onDrop={handleDrop}
                    selectedCard={selectedCard}
                    onCardSelect={handleCardSelect}
                    onCardDeselect={handleCardDeselect}
                    onMoveToPosition={handleMoveToPosition}
                    onDropZoneClick={handleDropZoneClick}
                    onCancelMove={handleCancelMove}
                    activeDropPosition={activeDropPosition}
                    isMoveMode={isMoveMode}
                    onMoveButtonClick={handleMoveButtonClick}
                    onMapClick={() => {
                      setSelectedRigForMap(rig.rigName);
                      setIsMapPanelOpen(true);
                    }}
                  />
                ))}
                {filteredRigData.every(rig => rig.jobs.length === 0) && (
                  <div className="flex items-center justify-center h-[400px]">
                    <div className="text-center text-gray-500">
                      <p className="text-lg">No jobs found</p>
                      <p className="text-sm mt-2">Try adjusting your search or filters</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Bar */}
            <BottomBar 
              onJobTypeFilter={handleJobTypeFilter}
              totalJobCounts={totalJobCounts}
              totalRigs={filteredRigData.length}
              totalJobs={filteredRigData.reduce((sum, rig) => sum + rig.jobs.length, 0)}
              onSave={handleSave}
              onUndo={handleUndo}
              hasUnsavedChanges={hasUnsavedChanges}
              changesCount={historyStack.length}
            />
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl mb-2">
                {currentPage === 'home' && 'Home'}
                {currentPage === 'calendar' && 'Calendar'}
                {currentPage === 'users' && 'Users'}
                {currentPage === 'profile' && 'Profile'}
                {currentPage === 'settings' && 'Settings'}
              </h2>
              <p className="text-gray-500">This page is under construction</p>
            </div>
          </div>
        )}
      </div>

      {/* History Panel */}
      <HistoryPanel isOpen={isHistoryPanelOpen} onClose={() => setIsHistoryPanelOpen(false)} />

      {/* Map Panel */}
      <MapPanel isOpen={isMapPanelOpen} onClose={() => setIsMapPanelOpen(false)} rigName={selectedRigForMap} />
    </div>
  );
}