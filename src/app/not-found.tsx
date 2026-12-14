import Link from "next/link";

export default function NotFound() {
  return (
    <div className="card">
      <p className="big">404</p>
      <h1>Page not found</h1>
      <p>This page does not exist.</p>
      <Link href="/">Go home</Link>
    </div>
  );
}
