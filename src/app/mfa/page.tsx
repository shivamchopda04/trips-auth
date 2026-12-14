import { Suspense } from "react";
import MfaForm from "./MfaForm";

export default function MfaPage() {
  return (
    <div className="card">
      <h1>Enter 6-digit verification code</h1>
      <p>Step 2 of 2. Demo code: <b>123456</b></p>
      <Suspense>
        <MfaForm />
      </Suspense>
    </div>
  );
}
