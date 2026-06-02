import type { ReactNode } from 'react';

export function DesktopLayout({ children }: { children: ReactNode }) {
  return <div className="hidden md:block">{children}</div>;
}

export function TabletLayout({ children }: { children: ReactNode }) {
  return <div className="hidden sm:block md:hidden">{children}</div>;
}

export function MobileLayout({ children }: { children: ReactNode }) {
  return <div className="block sm:hidden">{children}</div>;
}

export function renderBreakpoints(desktop: ReactNode, tablet: ReactNode, mobile: ReactNode) {
  return (
    <>
      <DesktopLayout>{desktop}</DesktopLayout>
      <TabletLayout>{tablet}</TabletLayout>
      <MobileLayout>{mobile}</MobileLayout>
    </>
  );
}
