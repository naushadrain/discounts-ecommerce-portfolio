import type { ReactNode } from "react";

export function Container({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return <div className={`mx-auto w-full px-5 sm:px-8 ${wide ? "max-w-[90rem]" : "max-w-6xl"}`}>{children}</div>;
}
