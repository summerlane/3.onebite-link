import Link from "next/link";
export function Header() {
  return (
    <header>
      <Link href="/">
        <strong>
          <svg viewBox="0 0 32 32" aria-hidden>
            <rect width="32" height="32" rx="10" fill="#7054ef" />
            <path
              fill="white"
              d="M10 8Q10 7 12 7H20Q22 7 22 9V25L16 21L10 25Z"
            />
          </svg>
          한입 링크
        </strong>
      </Link>
      <Link className="primary" href="/new">
        <svg viewBox="0 0 24 24" aria-hidden>
          <path d="M12 4V20M4 12H20" />
        </svg>
        새 링크
      </Link>
    </header>
  );
}
