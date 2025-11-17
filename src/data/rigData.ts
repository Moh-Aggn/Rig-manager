import { Job } from "../types/job";

export interface RigData {
  rigName: string;
  team: string;
  group: string;
  hp: string;
  dateFrom: string;
  dateTo: string;
  days: string;
  jobs: Job[];
}

// Helper function to generate random status
const randomStatus = (): 'red' | 'green' => Math.random() > 0.5 ? 'green' : 'red';

// Helper function to generate status labels
const generateStatusLabels = () => [
  { name: "AL Ready", status: randomStatus() },
  { name: "WOP Sent", status: randomStatus() },
  { name: "Constraint", status: randomStatus() },
  { name: "AL Equip", status: randomStatus() },
  { name: "Fence", status: randomStatus() },
  { name: "Cellar and Flar", status: randomStatus() }
];

const producers = ["Burgan", "West Kuwait", "Minagish", "Raudhatain", "Sabriya"];
const wellPrefixes = ["BG", "WK", "MG", "RW", "SB", "AH", "UM"];
const rigs = ["GC07", "GC09", "GC11", "GC13", "GC15", "GC17", "GC19", "GC21", "GC23", "GC25"];
const jobTypes: Array<'workover' | 'installation' | 'initial-com' | 'normal'> = ['workover', 'installation', 'initial-com', 'normal'];
const jobTypeNames = ["A/L Replacement", "A/L Installation", "Initial Com", "Normal"];

const generateJob = (id: number, jobNum: number, iconType: typeof jobTypes[number]): Job => {
  const typeIndex = jobTypes.indexOf(iconType);
  return {
    id: id.toString(),
    wellName: `${wellPrefixes[Math.floor(Math.random() * wellPrefixes.length)]}-${Math.floor(Math.random() * 9000 + 1000)}ST${Math.floor(Math.random() * 3 + 1)}`,
    jobNumber: `#${String(jobNum).padStart(2, '0')}`,
    jobType: jobTypeNames[typeIndex],
    producer: producers[Math.floor(Math.random() * producers.length)],
    dateRange: `${String(Math.floor(Math.random() * 28 + 1)).padStart(2, '0')}-Nov → ${String(Math.floor(Math.random() * 28 + 1)).padStart(2, '0')}-Dec-2025`,
    days: `${Math.floor(Math.random() * 14 + 3)} days`,
    rig: rigs[Math.floor(Math.random() * rigs.length)],
    expectedProduction: `${Math.floor(Math.random() * 500 + 200)} BOPD`,
    currentProduction: `${(Math.random() * 4 + 0.5).toFixed(1)} BOPD`,
    equipmentTags: ["Status", "ESP", Math.random() > 0.5 ? "Normal" : "High"],
    primaryTags: ["AL Ready", "WOP Sent", "Constraint"],
    secondaryTags: ["AL Equip", "Fence", "Cellar and Flar"],
    iconType: iconType,
    statusLabels: generateStatusLabels()
  };
};

export const rigData: RigData[] = [
  {
    rigName: "BWDC-130",
    team: "IB",
    group: "SCK",
    hp: "700",
    dateFrom: "06-Nov",
    dateTo: "09-May-2020",
    days: "03",
    jobs: [
      generateJob(1, 1, 'workover'),
      generateJob(2, 2, 'installation'),
      generateJob(3, 3, 'normal'),
      generateJob(4, 4, 'initial-com'),
      generateJob(5, 5, 'workover'),
      generateJob(6, 6, 'installation'),
      generateJob(7, 7, 'normal'),
      generateJob(8, 8, 'initial-com'),
      generateJob(9, 9, 'workover'),
      generateJob(10, 10, 'installation'),
      generateJob(11, 11, 'normal'),
      generateJob(12, 12, 'initial-com')
    ]
  },
  {
    rigName: "BWDC-145",
    team: "SC",
    group: "NK",
    hp: "850",
    dateFrom: "10-Nov",
    dateTo: "15-Nov-2025",
    days: "05",
    jobs: [
      generateJob(13, 1, 'initial-com'),
      generateJob(14, 2, 'normal'),
      generateJob(15, 3, 'workover'),
      generateJob(16, 4, 'installation'),
      generateJob(17, 5, 'initial-com'),
      generateJob(18, 6, 'normal'),
      generateJob(19, 7, 'workover'),
      generateJob(20, 8, 'installation'),
      generateJob(21, 9, 'initial-com'),
      generateJob(22, 10, 'normal'),
      generateJob(23, 11, 'workover')
    ]
  },
  {
    rigName: "BWDC-210",
    team: "TA",
    group: "WK",
    hp: "920",
    dateFrom: "20-Nov",
    dateTo: "28-Nov-2025",
    days: "08",
    jobs: [
      generateJob(24, 1, 'workover'),
      generateJob(25, 2, 'installation'),
      generateJob(26, 3, 'normal'),
      generateJob(27, 4, 'initial-com'),
      generateJob(28, 5, 'workover'),
      generateJob(29, 6, 'installation'),
      generateJob(30, 7, 'normal'),
      generateJob(31, 8, 'initial-com'),
      generateJob(32, 9, 'workover'),
      generateJob(33, 10, 'installation'),
      generateJob(34, 11, 'normal'),
      generateJob(35, 12, 'initial-com')
    ]
  },
  {
    rigName: "BWDC-275",
    team: "RS",
    group: "MG",
    hp: "1050",
    dateFrom: "01-Dec",
    dateTo: "12-Dec-2025",
    days: "11",
    jobs: [
      generateJob(36, 1, 'installation'),
      generateJob(37, 2, 'normal'),
      generateJob(38, 3, 'initial-com'),
      generateJob(39, 4, 'workover'),
      generateJob(40, 5, 'installation'),
      generateJob(41, 6, 'normal'),
      generateJob(42, 7, 'initial-com'),
      generateJob(43, 8, 'workover'),
      generateJob(44, 9, 'installation'),
      generateJob(45, 10, 'normal'),
      generateJob(46, 11, 'initial-com')
    ]
  },
  {
    rigName: "BWDC-320",
    team: "MT",
    group: "SB",
    hp: "1200",
    dateFrom: "15-Dec",
    dateTo: "25-Dec-2025",
    days: "10",
    jobs: [
      generateJob(47, 1, 'normal'),
      generateJob(48, 2, 'initial-com'),
      generateJob(49, 3, 'workover'),
      generateJob(50, 4, 'installation'),
      generateJob(51, 5, 'normal'),
      generateJob(52, 6, 'initial-com'),
      generateJob(53, 7, 'workover'),
      generateJob(54, 8, 'installation'),
      generateJob(55, 9, 'normal'),
      generateJob(56, 10, 'initial-com'),
      generateJob(57, 11, 'workover'),
      generateJob(58, 12, 'installation')
    ]
  }
];
