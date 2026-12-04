// src/data/mockSellCrops.ts

export type CropOffer = {
  id: number;
  buyerName: string;
  phone: string;
  avatar: string;
  price: number;
};

export type SellCrop = {
  id: number;
  cropName: string;
  cropType: string;
  quantity: string; 
  expectedPrice: string;
  image: string; // 👈 Image add ki
  status: "Open" | "Closed";
  postedOn: string;
  offers: CropOffer[];
};

export let centralSellCrops: SellCrop[] = [
  {
    id: 1,
    cropName: "Wheat",
    cropType: "Gandum",
    quantity: "100 Maund",
    expectedPrice: "3500",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&q=80&auto=format&fit=crop", // 👈 Unsplash Wheat image
    status: "Open",
    postedOn: "2 days ago",
    offers: [
      {
        id: 101,
        buyerName: "Ali Traders",
        phone: "0300 1112223",
        avatar: "https://i.pravatar.cc/150?img=11",
        price: 3400,
      },
      {
        id: 102,
        buyerName: "Zaid Agro",
        phone: "0321 4445556",
        avatar: "https://i.pravatar.cc/150?img=12",
        price: 3450,
      }
    ],
  },
  {
    id: 2,
    cropName: "Rice",
    cropType: "Basmati",
    quantity: "50 Maund",
    expectedPrice: "5000",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&q=80&auto=format&fit=crop", // 👈 Unsplash Rice image
    status: "Open",
    postedOn: "5 days ago",
    offers: [],
  },
];

export const addSellCrop = (crop: SellCrop) => {
  centralSellCrops = [crop, ...centralSellCrops];
};

export const updateSellCrop = (updatedCrop: SellCrop) => {
  centralSellCrops = centralSellCrops.map((c) =>
    c.id === updatedCrop.id ? updatedCrop : c
  );
};

export const toggleSellCropStatus = (id: number, status: "Open" | "Closed") => {
  centralSellCrops = centralSellCrops.map((c) =>
    c.id === id ? { ...c, status } : c
  );
};