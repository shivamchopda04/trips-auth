import { requirePage } from "@/lib/auth";
import { users } from "@/data/users";
import ForbiddenView from "@/components/ForbiddenView";

export default async function AdminPage() {
  const s = await requirePage("/admin");
  if (!s) return <ForbiddenView />;
  return (
    <div className="card">
      <h1>Admin: Full System Control</h1>
      <table>
        <thead><tr><th>Name</th><th>Email</th><th>Role</th></tr></thead>
        <tbody>
          {users.map((u) => <tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td>{u.role}</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}
