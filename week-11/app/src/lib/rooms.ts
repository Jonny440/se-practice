export interface Room {
  id: string;
  name: string;
  building: string;
  capacity: number;
  blocked: boolean;
}

export interface Booking {
  roomId: string;
  start: number; // minutes from midnight
  end: number; // minutes from midnight
  bookedBy: string;
}

export const ROOMS: Room[] = [
  { id: "r1", name: "A101", building: "Engineering Block", capacity: 40, blocked: false },
];

export const SAMPLE_BOOKINGS: Booking[] = [
  { roomId: "r1", start: 540, end: 600, bookedBy: "Sample booking 1" }, // 09:00–10:00
  { roomId: "r1", start: 780, end: 840, bookedBy: "Sample booking 2" }, // 13:00–14:00
];
