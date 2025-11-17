# Rig & Well Jobs Kanban - Features

## ✅ Completed Features

### 1. **Multi-Row Kanban Layout with Fixed Rig Info** 🆕
- **Row-Based Organization**: Each rig has its own dedicated row
- **Fixed Rig Info Panel** (139px width):
  - Rig name (e.g., "BWDC-130")
  - Team, Group, HP stats
  - Date range (From/To)
  - Duration in days
  - Stays fixed while job cards scroll
- **Horizontal Scrolling Cards**:
  - Job cards scroll independently for each rig
  - Fixed dimensions: 340px width × 254px height
  - Shows all content without cropping
  - Smooth horizontal scrolling

### 2. **Drag & Drop Within Rigs** 🎯
- ✅ Cards can be dragged and dropped within the same rig row
- ✅ **Automatic job number renumbering** (#01, #02, #03...) based on position
- ✅ Visual feedback (50% opacity while dragging)
- ✅ Smart behavior: Prevents cross-rig dragging (jobs stay in their rig)
- ✅ Works seamlessly with filtering and search

### 3. **Properly Sized Icons** 🎨

**Card Icons (Top-Left, 30×30px):**
- All job type icons now display at 30×30px inside a 50×50px gray container
- No stretching or distortion
- Proper aspect ratio maintained with `preserveAspectRatio="xMidYMid meet"`

**Toolbar Filter Icons (14×14px):**
- All filter icons at uniform 14×14px size
- Blue (#0060A9) when selected, gray (#636363) when inactive
- 40% opacity when not selected
- Proper aspect ratios maintained

**Icon Types:**
- 🔄 **Workover** - Exchange/swap arrows
- ⚙️ **A/L Installation** - Settings with circular paths
- 📊 **Initial Com** - Grid with cross-arrows
- 💎 **Normal** - Diamond/rhombus in square

### 4. **Fixed Card Dimensions**
- **Width**: 340px (fixed)
- **Height**: 254px (fixed)
- **All content visible**: No text cropping or overflow
- Proper padding and spacing for all elements:
  - Header section with icon and job info
  - Details section (date, days, rig, production)
  - Equipment tags (gray badges)
  - Primary tags (green badges)
  - Secondary tags (red badges)

### 5. **Horizontal Scrolling**
- ✅ Each rig row has independent horizontal scrolling
- ✅ Rig info panel stays fixed on the left
- ✅ Smooth scrolling for job cards
- ✅ Works perfectly with drag and drop
- ✅ `min-w-min` ensures proper scrolling behavior

### 6. **Collapsible Sidebar**
- **Location**: Left side of the screen
- **States**: 
  - Expanded (220px) - Shows logo, username, navigation with labels
  - Collapsed (80px) - Shows logo and icons only
- **Toggle**: Arrow button at the bottom
- **Navigation**: 
  - Home
  - Activities (currently active)
  - Calendar
  - Users
  - Profile, Log out, Settings

### 7. **Comprehensive Toolbar**
- **Search**: Real-time search across well name, job number, job type, and producer
- **View Toggles**: Grid and Kanban view buttons
- **Filter Button**: For advanced filtering
- **Dropdowns**: Schedule Only and Workover filters
- **Job Type Icons**: 4 clickable filter icons (14×14px)
  - Workover (exchange arrows)
  - A/L Installation (settings)
  - Initial Com (grid with arrows)
  - Normal (diamond)
- **Action Buttons**: History, Undo (disabled), Save (disabled)

### 8. **Job Cards Features**
Each card displays:
- **Icon**: 30×30px based on job type in 50×50px container
- **Well Name & Job Number** (auto-updates on reorder)
- **Job Type & Producer**
- **Date Range** (with calendar icon)
- **Duration** (with clock icon)
- **Rig Information** (with rig icon)
- **Production Data** (expected and current with chart icons)
- **Equipment Tags** (gray badges: Status, ESP, Normal/High)
- **Primary Tags** (green badges: AL Ready, WOP Sent, Constraint)
- **Secondary Tags** (red badges: AL Equip, Fence, Cellar and Flar)
- **Drag Handle**: Entire card is draggable

### 9. **Search Functionality**
Search filters jobs across all rigs by:
- Well name
- Job number
- Job type
- Producer name
Real-time filtering with instant results

### 10. **Job Type Filtering**
Click icons in toolbar to filter by:
- **Workover**: A/L Replacement jobs
- **Installation**: A/L Installation jobs
- **Initial Com**: Initial Commissioning jobs
- **Normal**: Normal Operation jobs

Multiple types can be selected simultaneously. When no types are selected, all jobs are shown.

### 11. **Footer Statistics**
Shows aggregated data across all rigs:
- Total filtered jobs / Total jobs
- Count by job type:
  - Workover
  - Installation
  - Initial Com
  - Normal

### 12. **Empty State**
When no jobs match filters, displays:
- "No jobs found" message
- Helpful hint to adjust filters

### 13. **Standardized Tags**
All cards include consistent tags:
- **Primary Tags (Green)**: 
  - AL Ready
  - WOP Sent
  - Constraint
- **Secondary Tags (Red)**: 
  - AL Equip
  - Fence
  - Cellar and Flar

## 🎨 Design Features

### Card Dimensions
- Width: 340px (fixed)
- Height: 254px (fixed)
- Border radius: 14px
- White background
- Shadow and border effects

### Icon Sizes
- **Card Icons**: 30×30px (inside 50×50px gray container)
- **Toolbar Icons**: 14×14px
- **Detail Icons**: 14×14px (calendar, clock, rig, chart)

### Color Scheme
- Primary Blue: `#0060a9`
- Background: `#e7e7e7`
- Card Background: White
- Gray Container: `#eeeeee`
- Green Tags: `#a7f0ba` (text: `#0e6027`)
- Red Tags: `#ffd7d9` (text: `#9d1023`)
- Border: `#d1d5dc`

### Typography
- Font Family: Roboto (Regular, Medium, SemiBold, Bold)
- Exact spacing and sizing from Figma design
- No text cropping or overflow

## 📋 Sample Data

The app includes 3 rigs with 8 total jobs:

**BWDC-130** (5 jobs):
1. BG-2393ST1 #01 - Workover
2. BG-2393ST1 #02 - Installation  
3. BG-2393ST1 #03 - Normal
4. BG-2393ST1 #04 - Initial Com
5. BG-2393ST1 #05 - Workover

**BWDC-145** (2 jobs):
1. WK-4567AB2 #01 - Initial Com
2. MG-7821CD1 #02 - Normal

**BWDC-210** (1 job):
1. RW-1234EF3 #01 - Workover

All cards include standardized primary and secondary tags.

## 🔧 Technical Details

### Components
- `/components/Sidebar.tsx` - Collapsible navigation
- `/components/Toolbar.tsx` - Search and filtering with proper icon sizes
- `/components/JobCard.tsx` - Fixed-size draggable job card with 30×30px icons
- `/components/RigFixedInfo.tsx` - Fixed rig information panel
- `/components/RigRow.tsx` - Rig row with fixed info and scrollable cards
- `/App.tsx` - Main application layout with multi-row rig logic

### Data Structure
- `/types/job.ts` - TypeScript interface for jobs
- `/data/rigData.ts` - Organized by rig with rig metadata
- `/imports/svg-1rdg2skmx4.ts` - Job type icon SVG paths
- `/imports/svg-yl5qytefa3.ts` - Rig info icon SVG paths

### State Management
- Search query state
- Job type filter state
- Filtered rig data (maintains rig structure)
- View type state (grid/kanban)
- Drag state (currently dragged job ID and source rig)
- Job order state (automatically updates job numbers per rig)

### Drag & Drop Behavior
- Cards are draggable via native HTML5 drag and drop
- Visual feedback: 50% opacity while dragging
- Cursor changes to indicate drag operation
- Job numbers automatically renumber after drop within same rig
- Prevents cross-rig dragging
- Works seamlessly with filtering and search

### Scrolling Behavior
- Vertical scroll: Multiple rig rows
- Horizontal scroll: Job cards within each rig (independent)
- Fixed rig info panel (doesn't scroll)
- Smooth scrolling experience

## 🚀 Future Enhancements

Potential additions:
- Status columns within each rig (Pending, In Progress, Completed, On Hold)
- Cross-rig job movement (with confirmation)
- Undo/Redo functionality (UI already in place)
- Save/Load layouts (UI already in place)
- History tracking (button already in place)
- Schedule filtering (dropdown already in place)
- Workover filtering (dropdown already in place)
- Grid view implementation
- Add new job modal
- Edit job functionality
- Delete job functionality
- Export data
- Print view
- Tag color customization
- Multi-select for batch operations
- Rig reordering
- Collapse/expand individual rig rows
