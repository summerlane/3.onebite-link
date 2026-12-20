import Link from "next/link";
export function Header() {
  return (
    <header>
      <Link href="/">
        <strong>
          <svg viewBox="0 0 32 32" aria-hidden>
            <path fill="#2ac1bc" d="M3 8Q3 2 9 2H23Q29 2 29 8V28Q29 31 26 30L16 25L6 30Q3 31 3 28Z" />
            <g fill="#153937">
              <circle cx="11" cy="12" r="1.6" />
              <circle cx="21" cy="12" r="1.6" />
            </g>
            <path d="M12 17Q16 22 20 17" fill="none" stroke="#153937" strokeWidth="2" strokeLinecap="round" />
            <circle cx="27" cy="5" r="4.5" fill="#ffd600" />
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
