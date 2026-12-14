import { requirePage } from "@/lib/auth";
import { listTripsFor } from "@/data/trips";
import ForbiddenView from "@/components/ForbiddenView";

export default async function AgentPage() {
  const s = await requirePage("/agent");
  if (!s) return <ForbiddenView />;
  const bookings = listTripsFor(s);
  return (
    <div className="card">
      <h1>Agent: Customer Bookings</h1>
      <p>{bookings.length} bookings to manage.</p>
      <ul>
        {bookings.map((b) => <li key={b.id}>{b.destination} on {b.date} ({b.status})</li>)}
      </ul>
    </div>
  );
}
