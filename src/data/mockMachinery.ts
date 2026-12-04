export type Machinery = {
  id: number;
  name: string;
  type: string;
  pricePerDay: number;
  location: string;
  image: string;
  isAvailable: boolean;
  ownerName: string;
  ownerEmail: string;
  ownerPhone: string;
  ownerAvatar: string;
};

export const machineryList: Machinery[] = [
  {
    id: 1,
    name: "John Deere Tractor",
    type: "Tractor",
    pricePerDay: 15000,
    location: "Main City Farms",
    image: "https://images.unsplash.com/photo-1592883499144-493e67a1a38c?w=600&q=80&auto=format&fit=crop",
    isAvailable: true,
    ownerName: "Ahmed Khan",
    ownerEmail: "usman.tariq@example.com",
    ownerPhone: "0300 1234567",
    ownerAvatar: "https://i.pravatar.cc/150?img=11",
  },
  {
    id: 2,
    name: "Combine Harvester",
    type: "Harvester",
    pricePerDay: 25000,
    location: "South Village",
    image: "https://images.unsplash.com/photo-1594964071980-2013f0e8b602?w=600&q=80&auto=format&fit=crop",
    isAvailable: true,
    ownerName: "Bilal Raza",
    ownerEmail: "usman.tariq@example.com",
    ownerPhone: "0321 7654321",
    ownerAvatar: "https://i.pravatar.cc/150?img=13",
  },
  {
    id: 3,
    name: "Rotavator",
    type: "Tillage Tool",
    pricePerDay: 5000,
    location: "North Fields",
    image: "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=600&q=80&auto=format&fit=crop",
    isAvailable: false,
    ownerName: "Usman Tariq",
    ownerEmail: "usman.tariq@example.com",
    ownerPhone: "0333 1122334",
    ownerAvatar: "https://i.pravatar.cc/150?img=14",
  },
];