import { useEffect } from "react";
import { useRouter } from "next/router";

export default function AdminRoot() {
  const router = useRouter();
  useEffect(() => { router.replace("/login"); }, []);
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", background: "#181a1a", color: "#ffca4d", fontFamily: "Cinzel, serif" }}>
      <p>Redirecting to login...</p>
    </div>
  );
}
