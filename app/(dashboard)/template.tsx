import React from 'react';

/** Remounts on navigation, giving each dashboard page one quick entrance. */
export default function DashboardTemplate({ children }: { children: React.ReactNode }) {
  return <div className="anim-page">{children}</div>;
}
