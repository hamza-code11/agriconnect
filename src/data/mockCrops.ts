export type Crop = {
  id: number;
  name: string;
  farmName: string;
  sowingDate: string;
  expectedHarvest: string;
  status: "active" | "completed";
  image?: string;
  progress: number;
  stages: { name: string; date: string; isCompleted: boolean; isCurrent?: boolean }[];
  tasks: { id: string; title: string; date: string; isDone: boolean }[];
};

export let centralCrops: Crop[] = [
  {
    id: 1,
    name: "Wheat",
    farmName: "Main Farm",
    sowingDate: "2026-11-10",
    expectedHarvest: "2027-04-20",
    status: "active",
    progress: 65,
    image: "https://images.unsplash.com/photo-1429081104093-c268ecee4b9a?w=600&q=80&auto=format&fit=crop",
    stages: [
      { name: "Sowing", date: "Nov 10, 2026", isCompleted: true },
      { name: "Germination", date: "Nov 18, 2026", isCompleted: true },
      { name: "Vegetative", date: "Dec 10, 2026", isCompleted: true },
      { name: "Flowering", date: "In Progress", isCompleted: false, isCurrent: true },
      { name: "Maturity", date: "Pending", isCompleted: false },
    ],
    tasks: [{ id: "t1", title: "Apply Urea Fertilizer", date: "2026-12-15", isDone: false }],
  },
  {
    id: 2,
    name: "Cotton",
    farmName: "South Field",
    sowingDate: "2026-09-05",
    expectedHarvest: "2027-02-15",
    status: "active",
    progress: 75,
    image: "https://images.unsplash.com/photo-1678078475682-1f515f5eeee8?w=600&q=80&auto=format&fit=crop",
    stages: [],
    tasks: [],
  },
  {
    id: 3,
    name: "Rice",
    farmName: "River Side",
    sowingDate: "2026-05-15",
    expectedHarvest: "2026-09-20",
    status: "completed",
    progress: 100,
    image: "https://unsplash.com/photos/C7HGPzPFPhE/download?force=true&w=600",
    stages: [],
    tasks: [],
  },
  {
    id: 4,
    name: "Maize",
    farmName: "North Field",
    sowingDate: "2026-07-01",
    expectedHarvest: "2026-10-30",
    status: "active",
    progress: 55,
    image: "https://images.unsplash.com/photo-1633527992904-53f86f81a23a?w=600&q=80&auto=format&fit=crop",
    stages: [],
    tasks: [],
  },
  {
    id: 5,
    name: "Sugarcane",
    farmName: "East Field",
    sowingDate: "2026-10-01",
    expectedHarvest: "2027-09-30",
    status: "active",
    progress: 45,
    image: "https://unsplash.com/photos/n5YzXR2f0lg/download?force=true&w=600",
    stages: [],
    tasks: [],
  },
];

export const updateCentralCrop = (updatedCrop: Crop) => {
  centralCrops = centralCrops.map((c) => (c.id === updatedCrop.id ? updatedCrop : c));
};