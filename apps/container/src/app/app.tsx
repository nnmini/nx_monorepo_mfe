import React, { useEffect, useRef } from 'react'; // ✅ Make sure React is imported
import NxWelcome from "./nx-welcome";
import { mount } from 'MarketingApp/MarketingApp'; // ✅ Match remote name/expose

console.log("mount...", mount);
export function App() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (ref.current) {
      mount(ref.current);
    }
  }, []);

  return (
    <div>
      <NxWelcome title="@mfev1/container" />
      {/* Mount point for remote app */}
      <div ref={ref}></div>
    </div>
  );
}

export default App;
