import type { SessionPayload } from "@/lib/session";

export interface Trip { id: string; ownerId: string; destination: string; date: string; status: string }

const trips: Trip[] = [
  { id: "t1", ownerId: "u1", destination: "Goa", date: "2027-01-15", status: "Confirmed" },
  { id: "t2", ownerId: "u1", destination: "Jaipur", date: "2027-02-03", status: "Pending" },
  { id: "t3", ownerId: "u9", destination: "Manali", date: "2027-03-10", status: "Confirmed" },
];

// Data-level check: a traveller only ever receives their own trips.
export function listTripsFor(s: SessionPayload): Trip[] {
  if (s.role === "traveller") return trips.filter((t) => t.ownerId === s.sub);
  return trips; // agent / admin
}
