import type { JSX } from "astro/jsx-runtime";
import type React from "react";

export default function HeadlineCard({children}: {children: React.ReactNode}): JSX.Element {
    return (
        <div className="border border-dove-gray p4 rounded-xl p-6 text-sm leading-[1.65]">
            {children}
        </div>
    )
}