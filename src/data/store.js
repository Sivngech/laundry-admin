// ទិន្នន័យបណ្តោះអាសន្នក្នុង memory (ជំនួសដោយ API ពេល Backend រួច)
export const schedules = [
  { id: "#ORD-1001", type: "Pickup", address: "No. 123, St. 271", schedule: "Dec 10, 09:00 AM", status: "Scheduled" },
  { id: "#ORD-1002", type: "Delivery", address: "No. 456, St. 163", schedule: "Dec 10, 11:00 AM", status: "In Progress" },
  { id: "#ORD-1003", type: "Pickup", address: "No. 789, St. 310", schedule: "Dec 10, 01:00 PM", status: "Delivered" },
  { id: "#ORD-1004", type: "Delivery", address: "No. 321, St. 598", schedule: "Dec 10, 03:00 PM", status: "Scheduled" },
  { id: "#ORD-1005", type: "Pickup", address: "No. 654, St. 271", schedule: "Dec 10, 04:00 PM", status: "Scheduled" },
];
export const addSchedule = (s) => schedules.unshift(s);