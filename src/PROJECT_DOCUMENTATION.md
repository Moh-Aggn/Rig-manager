# Rig and Well Job Management System - Complete Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [Architecture & Technology Stack](#architecture--technology-stack)
3. [User Interface Components](#user-interface-components)
4. [Features & Functionality](#features--functionality)
5. [Data Structures](#data-structures)
6. [User Interactions & Workflows](#user-interactions--workflows)
7. [Component Specifications](#component-specifications)
8. [Design System](#design-system)

---

## 1. Project Overview

### 1.1 Purpose
The Rig and Well Job Management System is a web-based Kanban board application designed for managing oil and gas rig operations and well jobs. It provides a visual interface for tracking multiple rigs, their assigned jobs, performance metrics, and movement history.

### 1.2 Key Capabilities
- Multi-row Kanban board with one row per rig
- Drag-and-drop job card reordering within rigs
- Click-to-move functionality for precise job positioning
- Real-time filtering by job type and search
- Performance tracking and analytics
- Movement history with financial metrics
- Interactive map visualization of rig locations
- Undo/redo functionality for all changes

### 1.3 Target Users
- Rig Managers
- Operations Coordinators
- Field Supervisors
- Planning Teams
- Executive Management

---

## 2. Architecture & Technology Stack

### 2.1 Frontend Framework
- **React 18** with TypeScript
- **Tailwind CSS v4.0** for styling
- **Vite** for build tooling

### 2.2 Key Libraries
- `recharts` - Data visualization and charting
- `lucide-react` - Icon library
- `react-hook-form@7.55.0` - Form management
- `motion/react` - Animations
- `sonner@2.0.3` - Toast notifications

### 2.3 Component Architecture
```
/
├── App.tsx (Main application)
├── components/
│   ├── Sidebar.tsx
│   ├── Toolbar.tsx
│   ├── RigRow.tsx
│   ├── JobCard.tsx
│   ├── HistoryPanel.tsx
│   ├── MapPanel.tsx
│   ├── BottomBar.tsx
│   └── ui/ (ShadCN components)
├── data/
│   └── rigData.ts
└── imports/ (Figma SVG assets)
```

---

## 3. User Interface Components

### 3.1 Main Application Layout

#### 3.1.1 Layout Structure
The application uses a horizontal flex layout with three main zones:

```
┌─────────────────────────────────────────────────────────┐
│ [Sidebar] │ [Main Content Area]                         │
│           │ ┌─────────────────────────────────────────┐ │
│           │ │ Toolbar                                 │ │
│           │ ├─────────────────────────────────────────┤ │
│           │ │                                         │ │
│           │ │ Rig Rows (Scrollable)                   │ │
│           │ │                                         │ │
│           │ └─────────────────────────────────────────┘ │
│           │ ┌─────────────────────────────────────────┐ │
│           │ │ Bottom Bar                              │ │
│           │ └─────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

#### 3.1.2 Background Color
- Primary background: `#e7e7e7` (light gray)
- Creates contrast with white component backgrounds

---

### 3.2 Sidebar Component

#### 3.2.1 Overview
- **Width (Expanded)**: 220px
- **Width (Collapsed)**: 80px
- **Position**: Fixed left side
- **Background**: White with shadow

#### 3.2.2 Sections

##### Header Section
- **Logo**: 60x60px image
- **Username Display**: "Username" in blue (#0060a9)
- **Role Badge**: "Admin" text with 40% opacity
- **Divider**: Horizontal line separator

##### Navigation Section
Contains 5 main navigation items:

1. **Home**
   - Icon: House/Home icon
   - Page identifier: 'home'

2. **Activities** (Default active)
   - Icon: Activity/Chart icon
   - Page identifier: 'activities'
   - Shows main Kanban board

3. **Reports**
   - Icon: Report/Chart icon
   - Page identifier: 'calendar'

4. **Calendar**
   - Icon: Calendar icon
   - Page identifier: 'calendar'

5. **Users**
   - Icon: Users/People icon
   - Page identifier: 'users'

##### Bottom Section
1. **Profile**
   - Icon: User profile icon
   - Page identifier: 'profile'

2. **Logout**
   - Icon: Logout/Exit icon
   - Non-clickable (display only)

3. **Settings**
   - Icon: Gear/Settings icon
   - Page identifier: 'settings'

##### Toggle Control
- **Collapse/Expand Button**
  - Located at bottom
  - Arrow icon indicates state
  - Smooth transition animation

#### 3.2.3 Active State Styling
- **Background**: Light blue (#EEF6FF)
- **Icon Color**: Blue (#0060a9)
- **Text Color**: Blue (#0060a9)
- **Left Indicator**: 4px wide blue vertical bar

#### 3.2.4 Collapsed State
- Shows only icons
- Logo remains visible
- Active indicator still displayed
- Clicking icons does not navigate (icons only)

---

### 3.3 Toolbar Component

#### 3.3.1 Location
- **Position**: Top of main content area
- **Padding**: 16px on all sides (except bottom: 8px)
- **Background**: Transparent (inherits from parent)

#### 3.3.2 Elements

##### Left Section
1. **Title**: "Activities" (24px, bold, #1d293d)

##### Center Section
1. **Search Bar**
   - Width: Flexible
   - Placeholder: "Search jobs..."
   - Icon: Search icon (left side)
   - Functionality: Real-time filtering
   - Searches across:
     - Well names
     - Job numbers
     - Job types
     - Producer names

##### Right Section
1. **View Toggle** (Grid/Kanban)
   - Icon buttons for view switching
   - Currently only Kanban view implemented
   - Active view highlighted

2. **Filter Button**
   - Icon: Filter icon
   - Opens job type filter dropdown

3. **History Button**
   - Icon: Clock icon
   - Opens history panel
   - Label: "History"

---

### 3.4 Rig Row Component

#### 3.4.1 Dimensions & Layout
- **Height**: 322.33px (fixed)
- **Structure**: Two-part horizontal layout
  1. Fixed left section (rig info): 171px width
  2. Scrollable right section (job cards): Flexible width

#### 3.4.2 Left Section - Rig Information

##### Rig Header
- **Rig Name**: Large, bold (e.g., "RIG01")
  - Font: Roboto Medium
  - Color: #1d293d

##### Metadata Grid
Displays in a 2-column layout:

**Row 1:**
- **Team**: Label + Value (e.g., "Alpha")
- **Group**: Label + Value (e.g., "Group A")

**Row 2:**
- **HP (Horsepower)**: Label + Value (e.g., "1500")
- **Stats Icon**: Clickable map icon
  - Opens Rig Performance panel
  - Icon size: 14x14px
  - Blue color (#0060a9)

##### Date Range Display
- **Format**: "DD MMM - DD MMM" (e.g., "01 Jan - 15 Feb")
- **Days Counter**: Shows total days (e.g., "45 days")
- Styled in gray text

##### Dimensions
- Width: 171px
- Height: 322.33px
- Background: White
- Border radius: 8px
- Shadow: Subtle box shadow

#### 3.4.3 Right Section - Job Cards Container

##### Container Properties
- **Background**: White
- **Padding**: 16px
- **Border radius**: 8px
- **Overflow**: Horizontal scroll (auto)
- **Gap between cards**: 16px

##### Scrollbar Behavior
- **Default**: Hidden
- **On Row Focus**: Visible
- **Styling**: Custom slim scrollbar
- **Height**: 8px
- **Color**: Gray

##### Auto-Scroll Feature
When dragging a job card:
- Automatically scrolls left when near left edge
- Automatically scrolls right when near right edge
- Scroll speed: Proportional to distance from edge

#### 3.4.4 Focused Row Indicator
- **Border**: 2px solid blue (#0060a9)
- **Applied when**: Row contains selected card in move mode

---

### 3.5 Job Card Component

#### 3.5.1 Dimensions
- **Width**: 340px (fixed)
- **Height**: 290px (fixed)
- **Border radius**: 12px
- **Shadow**: Elevated on hover/drag

#### 3.5.2 Card Structure

##### Header Section
1. **Job Number Badge**
   - Format: "#01", "#02", etc.
   - Background: Light gray
   - Position: Top left
   - Size: Small pill shape

2. **Job Type Icon**
   - Size: 30x30px
   - Position: Top right
   - Icons for different job types:
     - Drilling
     - Workover
     - Installation
     - Maintenance
     - Completion
     - Testing

##### Well Information Section
1. **Well Name**
   - Font: Medium weight, 16px
   - Color: Dark (#1d293d)
   - Format: "Well [Name]" (e.g., "Well A-01")

2. **Job Type Text**
   - Font: Regular, 14px
   - Color: Gray (#6b7280)

3. **Producer Name**
   - Font: Regular, 12px
   - Color: Light gray
   - Format: Company name

##### Status Labels Section
Grid of 5 status indicators:

1. **Safety**
   - Color: Green/Yellow/Red
   - Icon: Shield

2. **Quality**
   - Color: Green/Yellow/Red
   - Icon: Check circle

3. **Environment**
   - Color: Green/Yellow/Red
   - Icon: Leaf

4. **Production**
   - Color: Green/Yellow/Red
   - Icon: Gauge

5. **HSE**
   - Color: Green/Yellow/Red
   - Icon: Hard hat

Status Colors:
- Green (#22c55e): Good
- Yellow (#eab308): Warning
- Red (#ef4444): Critical

##### Production Metrics
1. **Expected Production**
   - Label: "Expected"
   - Value: "XXX BOPD" (Barrels of Oil Per Day)
   - Icon: Target

2. **Current Production**
   - Label: "Current"
   - Value: "XXX BOPD"
   - Icon: Trending up

##### Equipment Tags
- **Display**: Horizontal scrollable list
- **Style**: Small pills with gray background
- **Examples**: "BOP", "XMAS", "Pump", "Valve"
- **Spacing**: 4px gap between tags

##### Date Range Bar
- **Position**: Bottom of card
- **Format**: "DD MMM YYYY - DD MMM YYYY"
- **Duration**: "XX days"
- **Style**: Small text, gray color
- **Icon**: Calendar icon

#### 3.5.3 Card States

##### Default State
- Background: White
- Border: 1px solid light gray
- Shadow: Small

##### Hover State
- Shadow: Medium elevated
- Border: 1px solid blue (#0060a9)
- Cursor: Grab cursor

##### Dragging State
- Opacity: 60%
- Rotation: Slight tilt
- Shadow: Large elevated
- Cursor: Grabbing cursor

##### Selected State (Move Mode)
- Border: 2px solid blue (#0060a9)
- Background: Light blue tint
- "Move" button visible

##### Drop Preview State
- Dashed border
- Reduced opacity
- Placeholder appearance

---

### 3.6 Drop Zones

#### 3.6.1 Visual Appearance
- **Width**: 4px
- **Height**: Full card height (290px)
- **Default**: Invisible

#### 3.6.2 Active State
- **Background**: Blue (#0060a9)
- **Animation**: Pulsing effect
- **Opacity**: 60%

#### 3.6.3 Hover State
- **Background**: Solid blue
- **Opacity**: 100%
- **Width**: Expands to 8px
- **Cursor**: Pointer

#### 3.6.4 In Move Mode
- **Display**: Green indicator
- **Text**: "Drop Here"
- **Click action**: Moves selected card to position

---

### 3.7 Bottom Bar Component

#### 3.7.1 Layout
- **Position**: Fixed bottom
- **Height**: 64px
- **Background**: White
- **Shadow**: Top shadow for elevation
- **Padding**: 16px horizontal

#### 3.7.2 Elements

##### Left Section
1. **Job Type Filter Icons**
   - Size: 24x24px each
   - Spacing: 12px between icons
   - Display: 6 job type icons
   - States:
     - Active: Blue color (#0060a9)
     - Inactive: Gray color (#9ca3af)
   - Icons:
     - Drilling
     - Workover
     - Installation
     - Maintenance
     - Completion
     - Testing

##### Center Section
1. **Change Counter**
   - Format: "X changes made"
   - Color: Gray when no changes
   - Color: Blue when changes exist
   - Updates in real-time

##### Right Section
1. **Undo Button**
   - Icon: Undo/Arrow curved left
   - Label: "Undo"
   - Enabled: When history exists
   - Disabled: Gray and non-clickable

2. **Save Button**
   - Label: "Save Changes"
   - Style: Primary blue button
   - Enabled: When unsaved changes exist
   - Disabled: Gray background
   - Action: Saves all changes

#### 3.7.3 Filter Interaction
- **Click on icon**: Toggles filter for that job type
- **Active filters**: Cards of other types hidden
- **Multiple selection**: Allowed (shows cards matching any selected type)
- **All inactive**: Shows all cards

---

### 3.8 History Panel

#### 3.8.1 Panel Properties
- **Type**: Slide-in panel from right
- **Width**: 480px
- **Height**: Full screen
- **Background**: White
- **Animation**: Slide transition (300ms)
- **Overlay**: Semi-transparent black backdrop

#### 3.8.2 Header Section
- **Title**: "Change History"
- **Subtitle**: "All changes to the Kanban board"
- **Icon**: Clock icon (24x24px)
- **Close Button**: X icon (top right)

#### 3.8.3 Performance Summary Card

##### Location
- Top of content area
- Gradient background (blue to green)
- Rounded corners
- Border

##### Metrics Display
1. **Total Gain**
   - Label: "Total Gain"
   - Value: "$XXXk" format
   - Color: Green

2. **Average per Move**
   - Label: "Avg per Move"
   - Value: "$XXXk" format
   - Color: Blue

##### Performance Chart
- **Type**: Bar chart
- **Data**: Recent 5 movements
- **X-axis**: Well names
- **Y-axis**: Gain in thousands
- **Height**: 100px
- **Colors**: Blue bars
- **Hover**: Shows exact value

#### 3.8.4 History Entries

##### Entry Structure
Each history entry shows:

1. **Type Icon**
   - Move: Horizontal arrows (blue)
   - Create: Plus sign (green)
   - Update: Refresh icon (orange)
   - Delete: Minus sign (red)

2. **Description**
   - Main action text
   - Font: Medium weight, 14px

3. **Well Badge**
   - Format: "Well X-XX"
   - Background: White
   - Border: Gray
   - Color: Blue

4. **Gain Badge** (for moves)
   - Format: "$XXXk"
   - Background: Light green
   - Icon: Trending up
   - Color: Green

5. **Details**
   - Additional context
   - Font: Small, 12px
   - Color: Gray

6. **Metadata**
   - User icon + username
   - Clock icon + timestamp
   - Format: "YYYY-MM-DD HH:MM:SS"

##### Color Coding
- **Move**: Blue background (#EFF6FF)
- **Create**: Green background (#F0FDF4)
- **Update**: Orange background (#FFF7ED)
- **Delete**: Red background (#FEF2F2)

#### 3.8.5 Scrolling
- **Overflow**: Vertical scroll
- **Height**: Calculated (full height - header)
- **Scrollbar**: Custom styled

---

### 3.9 Rig Performance Panel (Map Panel)

#### 3.9.1 Panel Properties
- **Type**: Fixed overlay panel from right
- **Width**: 600px
- **Height**: Full screen
- **Background**: White
- **Shadow**: Large shadow
- **Z-index**: 50
- **Overlay Z-index**: 40

#### 3.9.2 Header Section
- **Title**: "Rig Performance"
- **Subtitle**: "[Rig Name] - Movement Track & Analytics"
- **Close Button**: X icon with hover effect

#### 3.9.3 Interactive Map

##### Map Container
- **Dimensions**: 600px width × 400px height
- **Border radius**: 8px
- **Background**: Gray (#f3f4f6)
- **Overflow**: Hidden

##### Map Style
- **Base**: OpenStreetMap style simulation
- **Features**:
  - Roads and highways (tan/white)
  - Landmarks (light green areas)
  - Oil field areas (light blue circles)
  - Coordinate grid (light gray lines)
- **Attribution**: "© OpenStreetMap | Kuwait Ahmadi Area"

##### Map Coordinates
- **Region**: Kuwait Ahmadi Area
- **Latitude range**: 29.07° - 29.14° N
- **Longitude range**: 48.05° - 48.12° E

##### Interactive Features

**Zoom Controls**
- Position: Bottom right
- Two buttons:
  1. Plus (+): Zoom in
  2. Minus (−): Zoom out
- Range: 0.6x to 2.0x
- Increment: 0.2x per click
- Transition: Smooth (300ms)

**Location Markers**
- **Start Point**:
  - Color: Green (#22c55e)
  - Size: 10px radius
  - Border: 3px white
  - Label: "Start"

- **Waypoints** (intermediate):
  - Color: Blue (#3b82f6)
  - Size: 8px radius
  - Border: 2.5px white

- **Current Location**:
  - Color: Red (#ef4444)
  - Size: 12px radius
  - Border: 3px white
  - Label: "Current"
  - Animation: Pulsing opacity
  - Pulsing ring effect

**Track Line**
- **Style**: Dashed line
- **Color**: Blue (#0060a9)
- **Width**: 4px
- **Pattern**: 8px dash, 4px gap
- **Opacity**: 80%
- **Connects**: All location points in order

**Hover Tooltips**
Appear when hovering over any marker:
- **Content**:
  - Well name (bold, blue)
  - Location name
  - Gain amount (with trending icon)
  - Date
- **Style**:
  - White background
  - Shadow
  - Border
  - Rounded corners
- **Position**: Above marker, centered
- **Transition**: Smooth fade in/out

**Interactive Behavior**
- Markers have 20px hover area
- Scale up on hover
- Cursor changes to pointer
- Labels hide when tooltip shows

#### 3.9.4 Movement History Section

##### Section Header
- Title: "Movement History with Performance"
- Icon: Clock icon
- Spacing: 16px bottom margin

##### Timeline Entries
Each entry displays:

1. **Timeline Marker**
   - Circle: 12px diameter
   - Colors:
     - Green: Start point
     - Blue: Waypoints
     - Red: Current (pulsing)
   - Vertical line connects entries

2. **Location Header**
   - Name: Bold, dark text
   - Date: Small, gray text
   - Badge: "Start", "Current" (color-coded)

3. **Performance Grid** (2x2)
   - **Well**:
     - Label: "WELL"
     - Value: Well name (blue)
   
   - **Gain**:
     - Label: "GAIN"
     - Value: $XXXk (green with icon)
   
   - **Duration**:
     - Label: "DURATION"
     - Value: "XX days"
   
   - **Per Day**:
     - Label: "PER DAY"
     - Value: $X.Xk/day (orange)

4. **Coordinates**
   - Format: "XX.XXXX°N, XX.XXXX°E"
   - Font: Small, gray
   - Position: Bottom

##### Entry Styling
- Background: Light gray (#f9fafb)
- Hover: Darker gray
- Border: Light gray
- Padding: 16px
- Border radius: 8px
- Gap: 12px between entries

#### 3.9.5 Statistics Section

##### Distance & Locations
Two stat cards:

1. **Total Distance**
   - Background: Light blue
   - Value: "~45 km"
   - Color: Blue

2. **Locations Visited**
   - Background: Light green
   - Value: Count of points
   - Color: Green

##### Performance Summary
Three detailed cards:

1. **Total Gain**
   - Value: Full dollar amount
   - Format: Comma-separated

2. **Average Gain per Job**
   - Calculated: Total / number of jobs
   - Format: Comma-separated

3. **Total Jobs**
   - Count of completed jobs

#### 3.9.6 Performance Chart

##### Chart Type
- Line chart with 3 metrics
- Library: Recharts

##### Metrics Displayed
1. **Gain** (Blue line)
   - Individual job gains
   - Y-axis: Thousands

2. **Cumulative** (Light blue line)
   - Running total of gains

3. **Efficiency** (Red line)
   - Gain per day ratio

##### Chart Features
- Grid: Light grid lines
- X-axis: Well names
- Y-axis: Auto-scaled
- Tooltip: Shows all values on hover
- Legend: Below chart
- Height: 300px
- Responsive width

---

## 4. Features & Functionality

### 4.1 Drag and Drop System

#### 4.1.1 Drag Initiation
**Trigger**: Mouse down on job card for 100ms

**Visual Feedback**:
- Card opacity reduces to 60%
- Shadow enlarges
- Cursor changes to "grabbing"
- Slight rotation effect

**State Management**:
```typescript
dragState: {
  jobId: string;
  rigName: string;
  sourceIndex: number;
}
```

#### 4.1.2 Drag Over Behavior

**Auto-scroll**:
- Activates within 50px of container edge
- Speed: Proportional to distance
- Direction: Based on cursor position

**Drop Zone Highlighting**:
- Shows blue vertical line between cards
- 4px wide, 290px tall
- Pulsing animation
- Updates position as cursor moves

**Valid Drop Targets**:
- Only within the same rig
- Cannot drop on self
- Must be between existing cards or at ends

#### 4.1.3 Drop Completion

**Success Conditions**:
- Drop zone is valid
- Within same rig boundary
- Mouse released over drop zone

**Actions on Drop**:
1. Remove card from source position
2. Insert card at target position
3. Renumber all job cards (#01, #02, etc.)
4. Update rig data state
5. Clear drag state
6. Add to history stack
7. Increment change counter
8. Enable undo button

**Visual Feedback**:
- Smooth position transition
- Card settles into new position
- Drop zones disappear
- Scroll position maintained

#### 4.1.4 Drag Cancel
**Triggers**:
- Press Escape key
- Mouse up outside drop zone
- Drop in invalid location

**Behavior**:
- Card returns to original position
- Smooth animation back
- All drag states cleared
- No changes recorded

---

### 4.2 Click-to-Move System

#### 4.2.1 Selection Phase

**Trigger**: Click on job card

**Visual Changes**:
- Blue border (2px) around card
- Light blue background tint
- "Move" button appears on card
- Card becomes "selected"

**State Update**:
```typescript
selectedCard: {
  jobId: string;
  rigName: string;
  jobNumber: string;
  wellName: string;
}
```

#### 4.2.2 Move Mode Activation

**Trigger**: Click "Move" button on selected card

**Visual Changes**:
- Rig row gets blue focus border
- Drop zones appear between all cards
- Drop zones show "Drop Here" text
- Selected card remains highlighted
- Other rows remain interactive

**State Update**:
```typescript
isMoveMode: true
```

#### 4.2.3 Position Selection

**Available Positions**:
- Before first card
- Between any two cards
- After last card

**Drop Zone Appearance**:
- Green vertical indicator
- "Drop Here" label
- Clickable area
- Hover effect (brighter green)

**Selection Action**:
- Click on any drop zone
- Card moves to that position
- Smooth animation
- Job numbers update

#### 4.2.4 Move Completion

**Actions**:
1. Move card to selected position
2. Renumber jobs in sequence
3. Clear selected card state
4. Exit move mode
5. Clear drop zones
6. Add to history
7. Update change counter

#### 4.2.5 Cancellation

**Methods**:
1. Click outside card
2. Press Escape
3. Click "Cancel" (if shown)

**Result**:
- Selection cleared
- Move mode disabled
- Drop zones hidden
- No changes made

---

### 4.3 Search and Filter System

#### 4.3.1 Text Search

**Location**: Toolbar center

**Search Behavior**:
- **Real-time**: Updates as you type
- **Case-insensitive**: Matches regardless of case
- **Debounced**: No delay (instant)

**Search Fields**:
1. Well name
2. Job number
3. Job type
4. Producer name

**Visual Feedback**:
- Matching cards remain visible
- Non-matching cards hidden
- Empty rig rows still show (with no cards)
- "No jobs found" message if all filtered

**Clear Search**:
- Backspace to empty
- Shows all cards again
- Filters remain active

#### 4.3.2 Job Type Filter

**Location**: Bottom bar (left section)

**Filter Icons** (6 types):
1. Drilling
2. Workover
3. Installation
4. Maintenance
5. Completion
6. Testing

**Interaction**:
- **Click icon**: Toggle filter for that type
- **Active state**: Blue color (#0060a9)
- **Inactive state**: Gray color (#9ca3af)

**Filter Logic**:
- Multiple selection: OR logic (show any)
- No selection: Show all
- Combines with search (AND logic)

**Visual Feedback**:
- Active icons highlight blue
- Non-matching cards disappear
- Matching cards slide into place

#### 4.3.3 Combined Filtering

**Priority**:
1. Search filter applied first
2. Job type filter applied to search results

**Example**:
- Search: "Well A"
- Filter: Drilling + Workover
- Result: Only drilling/workover jobs with "Well A" in any field

---

### 4.4 History and Undo System

#### 4.4.1 History Tracking

**Recorded Events**:
1. **Move**: Card position changes
   - Includes: well, gain, positions
2. **Create**: New card added (placeholder)
3. **Update**: Card details changed (placeholder)
4. **Delete**: Card removed (placeholder)

**History Entry Data**:
```typescript
{
  id: string;
  type: 'move' | 'create' | 'update' | 'delete';
  timestamp: string; // ISO format
  user: string; // User who made change
  description: string; // Human readable
  details?: string; // Additional context
  well?: string; // Well name
  gain?: number; // Financial gain
  fromPosition?: number;
  toPosition?: number;
}
```

#### 4.4.2 History Stack

**Implementation**:
- Array of previous states
- Maximum size: Unlimited (in memory)
- Cleared on save

**State Storage**:
```typescript
historyStack: RigData[][]
```

**When Added**:
- Before any drag-drop operation
- Before any click-to-move operation
- Not added for filter/search

#### 4.4.3 Undo Functionality

**Trigger**: Click "Undo" button in bottom bar

**Enabled When**:
- History stack has entries
- Changes have been made

**Action**:
1. Pop last state from stack
2. Restore rig data to that state
3. Re-apply current filters
4. Decrement change counter
5. Disable undo if stack empty

**Visual Feedback**:
- Cards animate to previous positions
- Numbers update
- Change counter decreases
- Button grays out if no more history

**Limitations**:
- Only undoes position changes
- Cannot undo search/filter
- Clears on save

#### 4.4.4 Change Counter

**Location**: Bottom bar center

**Display Format**:
- "0 changes made" - Gray
- "X changes made" - Blue (when X > 0)

**Update Triggers**:
- Increments on every move
- Decrements on undo
- Resets to 0 on save

**Purpose**:
- Visual reminder of unsaved work
- Enables/disables save button

---

### 4.5 Save System

#### 4.5.1 Save Button

**Location**: Bottom bar right

**States**:
- **Disabled**: 
  - Gray background
  - No changes to save
  - Not clickable
  
- **Enabled**:
  - Blue background (#0060a9)
  - White text
  - Clickable
  - Hover effect

**Trigger**: Unsaved changes exist

#### 4.5.2 Save Action

**When Clicked**:
1. Console log current data (placeholder)
2. Clear unsaved changes flag
3. Clear history stack
4. Reset change counter to 0
5. Disable save button
6. Disable undo button

**Future Implementation**:
- POST to backend API
- Show loading state
- Success/error toast
- Optimistic UI update

---

### 4.6 Navigation System

#### 4.6.1 Page Structure

**Available Pages**:
1. **Home** - Placeholder page
2. **Activities** - Main Kanban board (default)
3. **Reports** - Placeholder page
4. **Calendar** - Placeholder page
5. **Users** - Placeholder page
6. **Profile** - Placeholder page
7. **Settings** - Placeholder page

#### 4.6.2 Active Page Display

**Activities Page**:
- Shows toolbar
- Shows rig rows
- Shows bottom bar
- Main application functionality

**Other Pages**:
- Show placeholder content
- Hide toolbar and bottom bar
- Future implementation

---

### 4.7 Performance Analytics

#### 4.7.1 Rig Performance Panel

**Access**: Click map icon on any rig row

**Data Displayed**:
- Movement timeline
- Location history
- Financial gains
- Performance metrics
- Interactive map

#### 4.7.2 Movement Tracking

**Per Location**:
- Well name
- Location coordinates
- Date arrived
- Duration stayed
- Financial gain
- Gain per day

**Cumulative**:
- Total distance traveled
- Total locations visited
- Total gain across all jobs
- Average gain per job

#### 4.7.3 Performance Charts

**Chart Types**:
1. **Line Chart**:
   - Gain trend over time
   - Cumulative gain
   - Efficiency metric

2. **Bar Chart** (History Panel):
   - Recent 5 movements
   - Gain comparison

**Metrics Calculated**:
- Gain per job
- Gain per day
- Efficiency ratio
- Total performance

---

### 4.8 Responsive Scrolling

#### 4.8.1 Row-Level Scrolling

**Behavior**:
- Each rig row scrolls independently
- Horizontal scroll for job cards
- Scrollbar only visible when row focused

**Focus States**:
- **Focused**: Scrollbar visible
- **Unfocused**: Scrollbar hidden
- **Transition**: Smooth fade

#### 4.8.2 Auto-Scroll During Drag

**Trigger Zones**:
- Left 50px of container
- Right 50px of container

**Scroll Speed**:
- Starts slow at edge
- Increases toward boundary
- Maximum: 10px per frame
- Smooth acceleration

**Direction**:
- Left zone: Scroll left
- Right zone: Scroll right
- Outside zones: No scroll

---

## 5. Data Structures

### 5.1 Rig Data Structure

```typescript
interface RigData {
  rigName: string;        // e.g., "RIG01"
  team: string;          // e.g., "Alpha"
  group: string;         // e.g., "Group A"
  hp: number;            // Horsepower, e.g., 1500
  dateFrom: string;      // "DD MMM YYYY"
  dateTo: string;        // "DD MMM YYYY"
  days: number;          // Total days
  jobs: JobData[];       // Array of job cards
}
```

### 5.2 Job Data Structure

```typescript
interface JobData {
  id: string;                    // Unique identifier
  jobNumber: string;             // "#01", "#02", etc.
  wellName: string;              // e.g., "Well A-01"
  jobType: string;               // "Drilling", "Workover", etc.
  producer: string;              // Company name
  iconType: string;              // For filtering: "drilling", "workover", etc.
  statusLabels: StatusLabel[];   // Array of 5 status indicators
  expectedProduction: string;    // "XXX BOPD"
  currentProduction: string;     // "XXX BOPD"
  equipmentTags: string[];       // ["BOP", "XMAS", etc.]
  dateRange: string;             // "DD MMM YYYY - DD MMM YYYY"
  duration: string;              // "XX days"
}
```

### 5.3 Status Label Structure

```typescript
interface StatusLabel {
  type: 'safety' | 'quality' | 'environment' | 'production' | 'hse';
  status: 'good' | 'warning' | 'critical';
  icon: string;  // Icon name from lucide-react
}
```

### 5.4 History Entry Structure

```typescript
interface HistoryEntry {
  id: string;
  type: 'move' | 'create' | 'update' | 'delete';
  timestamp: string;        // ISO format
  user: string;            // Username
  description: string;     // Human readable action
  details?: string;        // Additional context
  well?: string;           // Well name if applicable
  gain?: number;           // Financial gain in dollars
  fromPosition?: number;   // Source position for moves
  toPosition?: number;     // Target position for moves
}
```

### 5.5 Map Point Structure

```typescript
interface MapPoint {
  lat: number;        // Latitude (Kuwait Ahmadi area)
  lng: number;        // Longitude
  date: string;       // "DD-MMM-YYYY"
  location: string;   // Location name
  well: string;       // Well name
  gain: number;       // Financial gain in dollars
  duration: string;   // "XX days" or "In Progress"
}
```

---

## 6. User Interactions & Workflows

### 6.1 Moving a Job Card - Drag and Drop

**Workflow**:
1. User hovers over job card
2. Cursor changes to grab cursor
3. User clicks and holds mouse button
4. After 100ms, drag initiates
5. Card reduces opacity, shows shadow
6. User moves mouse horizontally
7. Drop zones appear between cards
8. Active drop zone highlights blue
9. If near edge, auto-scroll activates
10. User releases mouse over drop zone
11. Card animates to new position
12. Job numbers renumber
13. Change counter increments
14. History stack updated

**Alternative - Cancel**:
- User presses Escape
- OR releases outside drop zone
- Card returns to original position
- No changes recorded

### 6.2 Moving a Job Card - Click to Move

**Workflow**:
1. User clicks on job card
2. Card gets blue border and highlight
3. "Move" button appears on card
4. User clicks "Move" button
5. Move mode activates
6. Rig row shows blue focus border
7. Drop zones appear with "Drop Here" labels
8. User clicks desired drop zone
9. Card moves to that position
10. Job numbers renumber
11. Move mode exits
12. Change counter increments
13. History stack updated

**Alternative - Cancel**:
- User clicks elsewhere
- OR presses Escape
- Selection clears
- Move mode exits
- No changes made

### 6.3 Searching for Jobs

**Workflow**:
1. User clicks search bar in toolbar
2. Types search query
3. Results filter in real-time
4. Non-matching cards fade out
5. Matching cards remain visible
6. Empty rigs show with no cards
7. User refines search or clears
8. All cards return when search cleared

### 6.4 Filtering by Job Type

**Workflow**:
1. User views job type icons in bottom bar
2. Clicks on one or more job type icons
3. Selected icons turn blue
4. Cards of unselected types disappear
5. Only matching cards show
6. User can add more types
7. Click icon again to deselect
8. All icons inactive shows all cards

**Combined with Search**:
- Search first, then filter
- Only matching search results shown
- Then job type filter applied

### 6.5 Viewing Rig Performance

**Workflow**:
1. User locates desired rig row
2. Clicks map icon in rig info section
3. Performance panel slides in from right
4. Interactive map displays
5. User can zoom in/out with +/- buttons
6. Hover over location markers for details
7. Scroll down to view movement history
8. Review performance metrics and charts
9. Click X or outside panel to close
10. Panel slides out

### 6.6 Viewing Change History

**Workflow**:
1. User clicks "History" button in toolbar
2. History panel slides in from right
3. Performance summary shows at top
4. User scrolls through history entries
5. Each entry shows details and metrics
6. Bar chart shows recent performance
7. User reviews changes
8. Clicks X or outside panel to close
9. Panel slides out

### 6.7 Undoing Changes

**Workflow**:
1. User makes one or more changes
2. Change counter shows number of changes
3. Undo button becomes enabled (blue)
4. User clicks "Undo" button
5. Last change reverts
6. Cards animate to previous positions
7. Change counter decrements
8. Can repeat to undo multiple changes
9. Undo disabled when no history

### 6.8 Saving Changes

**Workflow**:
1. User makes changes to board
2. Change counter shows unsaved changes
3. Save button becomes enabled (blue)
4. User clicks "Save Changes" button
5. Changes persist (console logged)
6. Change counter resets to 0
7. History stack clears
8. Save and Undo buttons disable
9. Board state is now "saved"

---

## 7. Component Specifications

### 7.1 Sidebar Component

**File**: `/components/Sidebar.tsx`

**Props**:
```typescript
interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  onHistoryClick?: () => void;
}
```

**State**:
- `isExpanded`: boolean (default: true)

**Key Functions**:
- Toggle between expanded/collapsed
- Navigate between pages
- Show active page indicator

**Sub-components**:
- SidebarExpanded
- SidebarCollapsed

### 7.2 Toolbar Component

**File**: `/components/Toolbar.tsx`

**Props**:
```typescript
interface ToolbarProps {
  onSearch: (query: string) => void;
  onJobTypeFilter: (types: string[]) => void;
  onViewChange: (view: 'grid' | 'kanban') => void;
  currentView: 'grid' | 'kanban';
  onHistoryClick: () => void;
}
```

**State**:
- Search query (controlled externally)
- Filter state (controlled externally)

**Key Functions**:
- Handle search input
- Toggle view mode
- Open history panel

### 7.3 RigRow Component

**File**: `/components/RigRow.tsx`

**Props**:
```typescript
interface RigRowProps {
  rigName: string;
  team: string;
  group: string;
  hp: number;
  dateFrom: string;
  dateTo: string;
  days: number;
  jobs: JobData[];
  dragState: DragState | null;
  dropTarget: DropTarget | null;
  onDragStart: (jobId: string, rigName: string, index: number) => void;
  onDragEnd: () => void;
  onDragOverDropZone: (rigName: string, index: number) => void;
  onDrop: (rigName: string, targetIndex: number) => void;
  selectedCard: SelectedCard | null;
  onCardSelect: (card: SelectedCard) => void;
  onCardDeselect: () => void;
  onMoveToPosition: (rigName: string, index: number) => void;
  onDropZoneClick: (rigName: string, index: number) => void;
  onCancelMove: () => void;
  activeDropPosition: DropPosition | null;
  isMoveMode: boolean;
  onMoveButtonClick: () => void;
  onMapClick: () => void;
}
```

**State**:
- Scroll position (internal)
- Focus state (internal)

**Key Functions**:
- Render rig information
- Manage job card container
- Handle scroll events
- Coordinate drag and drop
- Show/hide scrollbar

### 7.4 JobCard Component

**File**: `/components/JobCard.tsx`

**Props**:
```typescript
interface JobCardProps {
  job: JobData;
  rigName: string;
  index: number;
  isDragging: boolean;
  isSelected: boolean;
  isMoveMode: boolean;
  onDragStart: (jobId: string, rigName: string, index: number) => void;
  onDragEnd: () => void;
  onSelect: () => void;
  onDeselect: () => void;
  onMoveClick: () => void;
}
```

**State**:
- Drag start timer (internal)
- Hover state (internal)

**Key Functions**:
- Render job information
- Handle drag events
- Show move button
- Apply visual states

### 7.5 HistoryPanel Component

**File**: `/components/HistoryPanel.tsx`

**Props**:
```typescript
interface HistoryPanelProps {
  isOpen: boolean;
  onClose: () => void;
}
```

**State**:
- None (data from module constant)

**Key Functions**:
- Display history entries
- Show performance summary
- Render chart
- Handle close

### 7.6 MapPanel Component

**File**: `/components/MapPanel.tsx`

**Props**:
```typescript
interface MapPanelProps {
  isOpen: boolean;
  onClose: () => void;
  rigName: string;
}
```

**State**:
- `zoom`: number (1 default, 0.6-2.0 range)
- `hoveredPoint`: number | null

**Key Functions**:
- Render interactive map
- Handle zoom controls
- Show hover tooltips
- Display movement history
- Calculate performance metrics
- Render charts

### 7.7 BottomBar Component

**File**: `/components/BottomBar.tsx`

**Props**:
```typescript
interface BottomBarProps {
  selectedJobTypes: string[];
  onJobTypeToggle: (type: string) => void;
  changeCount: number;
  onUndo: () => void;
  onSave: () => void;
  canUndo: boolean;
  hasUnsavedChanges: boolean;
}
```

**State**:
- None (controlled externally)

**Key Functions**:
- Toggle job type filters
- Show change counter
- Enable/disable undo
- Enable/disable save

---

## 8. Design System

### 8.1 Color Palette

#### Primary Colors
- **Primary Blue**: `#0060a9`
  - Usage: Active states, buttons, links, borders
  
- **Dark Text**: `#1d293d`
  - Usage: Headings, primary text
  
- **Gray Text**: `#6b7280`
  - Usage: Secondary text, labels
  
- **Light Gray**: `#9ca3af`
  - Usage: Inactive states, disabled text

#### Status Colors
- **Green (Good)**: `#22c55e`
  - Usage: Success, positive status
  
- **Yellow (Warning)**: `#eab308`
  - Usage: Warnings, caution
  
- **Red (Critical)**: `#ef4444`
  - Usage: Errors, critical status
  
- **Orange**: `#f97316`
  - Usage: Updates, medium priority

#### Background Colors
- **Page Background**: `#e7e7e7`
- **Card Background**: `#ffffff`
- **Light Background**: `#f9fafb`
- **Blue Background**: `#eff6ff`
- **Green Background**: `#f0fdf4`
- **Red Background**: `#fef2f2`
- **Orange Background**: `#fff7ed`

### 8.2 Typography

#### Font Family
- **Primary**: Roboto
- **Weights**:
  - Regular: 400
  - Medium: 500
  - Semibold: 600
  - Bold: 700

#### Font Sizes
- **Extra Large**: 24px (Page titles)
- **Large**: 20px (Section headings)
- **Medium Large**: 18px (Card titles)
- **Base**: 16px (Body text)
- **Small**: 14px (Secondary text)
- **Extra Small**: 12px (Labels, captions)
- **Tiny**: 10px (Micro labels)

### 8.3 Spacing System

#### Padding/Margin Scale
- **4px**: Minimal spacing
- **8px**: Tight spacing
- **12px**: Comfortable spacing
- **16px**: Default spacing
- **24px**: Loose spacing
- **32px**: Section spacing
- **48px**: Large section spacing

#### Component Spacing
- **Card padding**: 16px
- **Button padding**: 12px horizontal, 8px vertical
- **Section gap**: 16px
- **Row gap**: 16px
- **Column gap**: 12px

### 8.4 Borders & Shadows

#### Border Radius
- **Small**: 4px (Badges, small buttons)
- **Medium**: 8px (Cards, inputs)
- **Large**: 12px (Job cards, panels)
- **Extra Large**: 14px (Rig rows, buttons)

#### Shadows
- **Small**: `0 1px 2px rgba(0,0,0,0.05)`
- **Medium**: `0 4px 6px rgba(0,0,0,0.1)`
- **Large**: `0 10px 15px rgba(0,0,0,0.1)`
- **Extra Large**: `0 20px 25px rgba(0,0,0,0.15)`

### 8.5 Transitions

#### Duration
- **Fast**: 150ms (Hover, small changes)
- **Medium**: 300ms (Panels, cards)
- **Slow**: 500ms (Major layout changes)

#### Easing
- **Default**: ease-in-out
- **Sharp**: cubic-bezier(0.4, 0.0, 0.2, 1)
- **Smooth**: cubic-bezier(0.4, 0.0, 0.6, 1)

### 8.6 Icons

#### Size Standards
- **Small**: 14x14px (Inline icons)
- **Medium**: 20x20px (UI icons)
- **Large**: 24x24px (Navigation icons)
- **Extra Large**: 30x30px (Job type icons on cards)

#### Library
- **Source**: lucide-react
- **Style**: Outlined
- **Stroke width**: 2px

---

## 9. Technical Specifications

### 9.1 Performance Considerations

#### Rendering Optimization
- Job cards use React.memo for performance
- Virtual scrolling not needed (manageable data size)
- Drag and drop throttled to 60fps
- Filter operations debounced

#### State Management
- Single source of truth in App.tsx
- Props drilling for data flow
- No external state management library
- Local state for UI-only concerns

#### Bundle Size
- Tree-shaking enabled
- Code splitting not needed (small app)
- SVG icons imported as components
- No heavy dependencies

### 9.2 Browser Compatibility

#### Supported Browsers
- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions

#### Required Features
- ES6+ JavaScript
- CSS Grid and Flexbox
- CSS Custom Properties
- SVG support
- Local Storage (for future)

### 9.3 Accessibility

#### Current Implementation
- Semantic HTML elements
- Button elements for clickable items
- Alt text for images
- Color contrast ratios

#### Future Improvements
- Keyboard navigation for drag-drop
- ARIA labels for panels
- Focus management
- Screen reader announcements
- High contrast mode

### 9.4 Future Enhancements

#### Planned Features
1. **Backend Integration**
   - REST API for data persistence
   - Real-time updates via WebSocket
   - User authentication
   - Multi-user collaboration

2. **Advanced Filtering**
   - Date range filters
   - Production value filters
   - Status-based filters
   - Custom filter combinations

3. **Reporting**
   - PDF export
   - Excel export
   - Custom report builder
   - Scheduled reports

4. **Mobile Support**
   - Responsive design
   - Touch gestures
   - Mobile-optimized UI
   - Offline capability

5. **Additional Views**
   - Calendar view
   - Gantt chart view
   - List view
   - Dashboard view

6. **Notifications**
   - Real-time alerts
   - Email notifications
   - In-app notifications
   - Notification preferences

---

## 10. Glossary

### Industry Terms
- **BOPD**: Barrels of Oil Per Day
- **BOP**: Blowout Preventer
- **XMAS**: Christmas Tree (wellhead assembly)
- **HP**: Horsepower
- **HSE**: Health, Safety, and Environment
- **Workover**: Well maintenance operation
- **Completion**: Final phase of well construction

### Application Terms
- **Job Card**: Visual representation of a well job
- **Rig Row**: Horizontal row showing one rig and its jobs
- **Drop Zone**: Area between cards where jobs can be dropped
- **Move Mode**: State where user selects position for card
- **History Stack**: Array of previous board states for undo
- **Change Counter**: Display of unsaved modifications

---

## Document Version
- **Version**: 1.0
- **Last Updated**: November 17, 2025
- **Author**: System Documentation
- **Status**: Complete

---

## Support & Contact
For questions or issues with this documentation, please contact the development team.
