"use client";

import { usePathname } from "next/navigation";
import { ReactNode } from "react";

interface ClientLayoutWrapperProps {
  children: ReactNode;
  header: ReactNode;
  footer: ReactNode;
}

export default function ClientLayoutWrapper({
  children,
  header,
  footer,
}: ClientLayoutWrapperProps) {
  const pathname = usePathname();
  const isBackend = pathname?.startsWith("/admin") || pathname?.startsWith("/login");

  if (isBackend) {
    return <main>{children}</main>;
  }

  return (
    <>
      {header}
      <main>{children}</main>
      {footer}
    </>
  );
}
