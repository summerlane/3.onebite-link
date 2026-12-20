"use client";

import { useState } from "react";
import type { Bookmark } from "@/lib/bookmarks";

function Cover({ brand }: { brand: string }) {
  const marks: Record<string, React.ReactNode> = {
    Figma: (
      <svg viewBox="0 0 40 60">
        <path fill="#f24e1e" d="M20 0H10a10 10 0 0 0 0 20h10Z" />
        <path fill="#ff7262" d="M20 0h10a10 10 0 0 1 0 20H20Z" />
        <path fill="#a259ff" d="M20 20H10a10 10 0 0 0 0 20h10Z" />
        <circle cx="30" cy="30" r="10" fill="#1abcfe" />
        <path fill="#0acf83" d="M20 40H10a10 10 0 1 0 10 10Z" />
      </svg>
    ),
    "Next.js": (
      <b className="next">
        NEXT<small>.js</small>
      </b>
    ),
    Linear: (
      <>
        <svg viewBox="0 0 40 40" fill="currentColor">
          <clipPath id="disc">
            <circle cx="20" cy="20" r="20" />
          </clipPath>
          <path
            clipPath="url(#disc)"
            d="M0 0H40V40L0 0M0 3L37 40H32L0 8ZM0 11L29 40H24L0 16ZM0 19L21 40H16L0 24ZM0 27L13 40H0Z"
          />
        </svg>
        Linear
      </>
    ),
    "Tailwind CSS": (
      <>
        <svg viewBox="0 0 54 33" fill="#00bcff">
          <path d="M27 0Q16.2 0 13.5 11C17 5.5 22 5 27 10C33 16 36 16.5 40.5 16.5Q51.3 16.5 54 5.5C50 11 46 11.5 40.5 6.5Q35 0 27 0M0 27.5C4 22 8 21.5 13.5 26.5Q19 33 27 33Q38 33 40.5 22C37 27.5 32 28 27 23C21 17 18 16.5 13.5 16.5Q3 16.5 0 27.5" />
        </svg>
        tailwindcss
      </>
    ),
    Notion: (
      <>
        <svg viewBox="0 0 44 46">
          <path d="M2 4L34 1L42 7V41L10 45L2 38Z" fill="black" />
          <path fill="white" d="M6 5L33 3L38 7L12 9ZM12 12L39 10V38L12 42Z" />
          <text
            x="14"
            y="36"
            fontFamily="Georgia"
            fontSize="28"
            fontWeight="bold"
          >
            N
          </text>
        </svg>
        Notion
      </>
    ),
    Dribbble: (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
      >
        <circle cx="32" cy="32" r="29" />
        <path d="M17 7Q36 28 43 59M4 27Q40 28 53 12M11 52Q27 27 61 36" />
      </svg>
    ),
    Vercel: <>▲ Vercel</>,
    React: (
      <svg
        viewBox="-32 -30 64 60"
        fill="none"
        stroke="#61dafb"
        strokeWidth="2.5"
      >
        <circle r="4" fill="#61dafb" />
        {[0, 60, 120].map((a) => (
          <ellipse key={a} rx="30" ry="11" transform={`rotate(${a})`} />
        ))}
      </svg>
    ),
    Medium: <strong>Medium</strong>,
  };
  return (
    <div aria-hidden className="cover" data-brand={brand}>
      {Object.hasOwn(marks, brand)
        ? marks[brand]
        : brand.slice(0, 1).toUpperCase()}
    </div>
  );
}

export function LinkCard({ link }: { link: Bookmark }) {
  const [failed, setFailed] = useState<string>();
  const host = new URL(link.url).hostname;
  return (
    <a href={link.url} target="_blank" rel="noopener noreferrer">
      {link.thumbnail && failed !== link.thumbnail ? (
        <div className="cover">
          {/* External bookmark images can come from any domain. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={link.thumbnail}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            className="size-full object-cover"
            onError={() => setFailed(link.thumbnail)}
          />
        </div>
      ) : (
        <Cover brand={link.brand ?? host} />
      )}
      <div className="details">
        <h2>{link.title}</h2>
        {link.description?.trim() && <p>{link.description}</p>}
        <span>{host}</span>
        <svg viewBox="0 0 24 24" aria-hidden>
          <path d="M6 18L18 6M6 6H18V18" />
        </svg>
      </div>
    </a>
  );
}
