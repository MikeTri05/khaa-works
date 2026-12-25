import Link from "next/link";

// Bentuk kotaknya sama persis dengan src/app/icon.svg, tanpa latar.
export default function Logo() {
  return (
    <Link href="/" className="flex min-h-11 items-center gap-3 text-white" aria-label="Khaa Works, ke beranda">
      <svg aria-hidden="true" width="34" height="34" viewBox="14 14 36 36">
        <g fill="#fff">
          <rect x="15.36" y="15.36" width="9.36" height="9.36" rx="1.82" />
          <rect x="15.36" y="27.32" width="9.36" height="9.36" rx="1.82" />
          <rect x="15.36" y="39.28" width="9.36" height="9.36" rx="1.82" />
          <rect x="39.28" y="15.36" width="9.36" height="9.36" rx="1.82" />
          <rect x="39.28" y="39.28" width="9.36" height="9.36" rx="1.82" />
        </g>
        <rect x="27.32" y="27.32" width="9.36" height="9.36" rx="1.82" fill="#C6F432" />
      </svg>
      <span className="font-judul text-[21px] font-bold tracking-[-0.01em]">Khaa Works</span>
    </Link>
  );
}
