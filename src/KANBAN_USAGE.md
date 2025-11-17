# Job Card Component - Usage Guide

## Overview
The JobCard component is a reusable card designed for displaying rig and well job information in a horizontal Kanban view.

## Component Location
- **Component**: `/components/JobCard.tsx`
- **Type Definition**: `/types/job.ts`
- **Mock Data**: `/data/mockJobs.ts`

## Job Data Structure

```typescript
interface Job {
  id: string;                    // Unique identifier
  wellName: string;               // e.g., "BG-2393ST1"
  jobNumber: string;              // e.g., "#01"
  jobType: string;                // e.g., "A/L Replacement"
  producer: string;               // e.g., "Burgan"
  dateRange: string;              // e.g., "06-Nov →12-Nov-2025"
  days: string;                   // e.g., "11 days"
  rig: string;                    // e.g., "GC07"
  expectedProduction?: string;    // e.g., "300 BOPD" (optional)
  currentProduction?: string;     // e.g., "1.9 BOPD" (optional)
  equipmentTags: string[];        // e.g., ["Status", "ESP", "Normal"]
  primaryTags: string[];          // Green/Orange tags
  secondaryTags: string[];        // Red tags
  iconType: 'workover' | 'installation';
}
```

## Usage Example

### Basic Usage
```tsx
import { JobCard } from "./components/JobCard";

const job = {
  id: "1",
  wellName: "BG-2393ST1",
  jobNumber: "#01",
  jobType: "A/L Replacement",
  producer: "Burgan",
  dateRange: "06-Nov →12-Nov-2025",
  days: "11 days",
  rig: "GC07",
  expectedProduction: "300 BOPD",
  currentProduction: "1.9 BOPD",
  equipmentTags: ["Status", "ESP", "Normal"],
  primaryTags: ["AL Ready", "WOP Sent", "Constraint"],
  secondaryTags: ["AL Equip", "Fence", "Cellar and Flar"],
  iconType: "workover"
};

<JobCard job={job} />
```

### Horizontal Kanban Layout
```tsx
import { JobCard } from "./components/JobCard";
import { mockJobs } from "./data/mockJobs";

function KanbanView() {
  return (
    <div className="flex gap-6 overflow-x-auto p-6">
      {mockJobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
}
```

## Creating New Jobs

### Method 1: Direct Object
```tsx
const newJob: Job = {
  id: "6",
  wellName: "NEW-WELL",
  jobNumber: "#06",
  jobType: "A/L Installation",
  producer: "New Producer",
  dateRange: "01-Dec →05-Dec-2025",
  days: "4 days",
  rig: "GC15",
  equipmentTags: ["Status", "ESP"],
  primaryTags: ["AL Ready"],
  secondaryTags: [],
  iconType: "installation"
};
```

### Method 2: Using State
```tsx
const [jobs, setJobs] = useState<Job[]>(mockJobs);

const addNewJob = () => {
  const newJob: Job = { /* ... job data ... */ };
  setJobs([...jobs, newJob]);
};
```

## Icon Types

- **`workover`**: Shows a square icon with exchange arrows (for replacement jobs)
- **`installation`**: Shows a settings/gear icon (for installation jobs)

## Tag Colors

### Primary Tags (Green Background)
- Color: `#a7f0ba` (light green)
- Text: `#0e6027` (dark green)
- Use for: Positive status like "AL Ready", "WOP Sent"

### Secondary Tags (Red Background)
- Color: `#ffd7d9` (light red)
- Text: `#9d1023` (dark red)
- Use for: Issues or requirements like "AL Equip", "Fence"

### Equipment Tags (Gray Background)
- Color: `#eeeeee` (light gray)
- Text: `#636363` (dark gray)
- Use for: Equipment status like "Status", "ESP", "Normal"

## Customization

### Adding New Fields
1. Update the `Job` interface in `/types/job.ts`
2. Modify the `JobCard` component to display the new field
3. Update mock data in `/data/mockJobs.ts`

### Styling
The component uses exact Figma design specifications. To modify:
- Maintain the current class structure for consistency
- All colors use specific hex values from the design
- Font family: Roboto (Regular, Medium, SemiBold, Bold)

## Current App Features

- **Horizontal Scrolling**: Cards are displayed in a horizontal row
- **Add New Job**: Button to dynamically add new job cards
- **Toggle View**: Switch between Kanban view and original design
- **Stats Footer**: Shows total jobs and breakdown by type
