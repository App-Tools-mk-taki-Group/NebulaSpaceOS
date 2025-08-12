import { useState, useEffect } from "react";
import Desktop from "@/components/desktop/Desktop";
import StartupAnimation from "@/components/desktop/StartupAnimation";

export default function DesktopPage() {
  const [showStartup, setShowStartup] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowStartup(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {showStartup && <StartupAnimation />}
      <Desktop />
    </>
  );
}
