import { requirePage } from "@/lib/auth";
import { listTripsFor } from "@/data/trips";
import ForbiddenView from "@/components/ForbiddenView";

export default async function MyTrips() {
  const s = await requirePage("/my-trips");
  if (!s) return <ForbiddenView />;
  const trips = listTripsFor(s);
  return (
    <div className="card">
      <h1>My Trips</h1>
      <table>
        <thead><tr><th>Destination</th><th>Date</th><th>Status</th></tr></thead>
        <tbody>
          {trips.map((t) => (
            <tr key={t.id}><td>{t.destination}</td><td>{t.date}</td><td>{t.status}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
