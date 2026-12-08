// Temporary data so the dashboard UI can be built before the backend exists.
// Later, AdminDashboard fetches these from the Spring Boot API instead
// (e.g. GET /api/enquiries?limit=4 and GET /api/salon).
//
// Statuses are written the way a Java enum is serialized to JSON
// (NEW, FOLLOW_UP, ...), so the real API response will drop in unchanged.

// To show your real salon photo:
//   import salonPhoto from "../../../assets/salon-interior.jpg";
//   ...and set imageSrc: salonPhoto below.

export const recentEnquiries = [
  { id: 1, customerName: "Asha Kumar", service: "Hair cut", status: "NEW", date: "2025-04-27" },
  { id: 2, customerName: "Meena S.", service: "Hair spa", status: "FOLLOW_UP", date: "2025-04-26" },
  { id: 3, customerName: "Karthik R.", service: "Hair styling", status: "CONTACTED", date: "2025-04-26" },
  { id: 4, customerName: "Divya P.", service: "Facial", status: "COMPLETED", date: "2025-04-25" },
  { id: 2, customerName: "Meena S.", service: "Hair spa", status: "FOLLOW_UP", date: "2025-04-26" },
  { id: 3, customerName: "Karthik R.", service: "Hair styling", status: "CONTACTED", date: "2025-04-26" },
  { id: 4, customerName: "Divya P.", service: "Facial", status: "COMPLETED", date: "2025-04-25" },
  { id: 2, customerName: "Meena S.", service: "Hair spa", status: "FOLLOW_UP", date: "2025-04-26" },
  { id: 3, customerName: "Karthik R.", service: "Hair styling", status: "CONTACTED", date: "2025-04-26" },
  { id: 4, customerName: "Divya P.", service: "Facial", status: "COMPLETED", date: "2025-04-25" },
];

export const salonInfo = {
  name: "G Cube Salon",
  address: "123 Style Avenue, Bangalore",
  openingHours: "9:00 AM – 9:00 PM",
  imageSrc: null,
};
