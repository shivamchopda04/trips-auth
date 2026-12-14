import type { Role } from "@/data/users";

// Single source of truth: which roles may open which pages.
export const routeAccess: Record<string, Role[]> = {
  "/my-trips": ["traveller", "agent", "admin"],
  "/agent": ["agent", "admin"],
  "/admin": ["admin"],
};

export function allowedRoles(pathname: string): Role[] | undefined {
  const base = Object.keys(routeAccess).find((p) => pathname === p || pathname.startsWith(p + "/"));
  return base ? routeAccess[base] : undefined;
}
