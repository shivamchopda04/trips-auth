import { Suspense } from "react";
import LoginForm from "./LoginForm";

export default function LoginPage() {
  return (
    <div className="card">
      <h1>Login</h1>
      <Suspense>
        <LoginForm />
      </Suspense>
    </div>
  );
}
