import type { ReactNode } from "react";

export function Container({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return (
    <div
      className={`mx-auto w-full px-5 min-[36rem]:max-w-[33.75rem] md:max-w-[45rem] min-[62rem]:max-w-[60rem] min-[75rem]:max-w-[71.25rem] ${wide ? "min-[87.5rem]:w-[calc(100%-5rem)] min-[87.5rem]:max-w-[94rem]" : ""}`}
    >
      {children}
    </div>
  );
}
