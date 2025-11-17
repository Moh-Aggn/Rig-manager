export interface Job {
  id: string;
  wellName: string;
  jobNumber: string;
  jobType: string;
  producer: string;
  dateRange: string;
  days: string;
  rig: string;
  expectedProduction?: string;
  currentProduction?: string;
  equipmentTags: string[];
  primaryTags: string[];
  secondaryTags: string[];
  iconType: 'workover' | 'installation' | 'initial-com' | 'normal';
  statusLabels: {
    name: string;
    status: 'red' | 'green';
  }[];
}