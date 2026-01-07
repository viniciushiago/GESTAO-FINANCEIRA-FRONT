import type { ReactNode } from "react";
import { Menu } from "./menu";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <Menu />
      <main style={{ padding: 20 }}>
        {children}
      </main>
    </>
  );
}