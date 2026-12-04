export type Offer = {
  id: number;
  workerName: string;
  phone: string;
  price: number;
  avatar: string;
};

export type LabourJob = {
  id: number;
  workType: string;
  workersRequired: number;
  requiredDate: string;
  offeredPrice: string; // Optional (?) hata diya
  status: "Open" | "Closed";
  postedOn: string;
  offers: Offer[];
};

export let centralLabourJobs: LabourJob[] = [
  {
    id: 1,
    workType: "Wheat Harvesting",
    workersRequired: 5,
    requiredDate: "2027-04-15",
    offeredPrice: "2,000", // Har job me price zaroori hai ab
    status: "Open",
    postedOn: "Today, 10:30 AM",
    offers: [
      {
        id: 101,
        workerName: "Rashid Ali",
        phone: "0300 1234567",
        price: 2500,
        avatar: "https://i.pravatar.cc/150?img=11",
      },
      {
        id: 102,
        workerName: "Imran Sheikh",
        phone: "0321 7654321",
        price: 2300,
        avatar: "https://i.pravatar.cc/150?img=13",
      }
    ],
  },
  {
    id: 2,
    workType: "Weeding & Cleaning",
    workersRequired: 2,
    requiredDate: "2026-06-02",
    offeredPrice: "1,500", // Yahan bhi price add kar diya
    status: "Open",
    postedOn: "Yesterday",
    offers: [],
  },
];

export const addLabourJob = (job: LabourJob) => {
  centralLabourJobs = [job, ...centralLabourJobs];
};

export const toggleJobStatus = (jobId: number, newStatus: "Open" | "Closed") => {
  centralLabourJobs = centralLabourJobs.map(job => 
    job.id === jobId ? { ...job, status: newStatus } : job
  );
};


export const updateLabourJob = (updatedJob: LabourJob) => {
  centralLabourJobs = centralLabourJobs.map(job => 
    job.id === updatedJob.id ? updatedJob : job
  );
};