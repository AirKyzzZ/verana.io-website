"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const ResolveDid = dynamic(() => import("../ResolveDid"), { ssr: false });

export default function LiveResolve() {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: "600px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="on-paper min-h-[36rem] bg-bg p-4 sm:p-6">
      {near ? <ResolveDid compact initial="playground-demo" /> : null}
    </div>
  );
}
