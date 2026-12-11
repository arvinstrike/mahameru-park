import type { ReactNode } from "react";
import { isTodo, type Rich, type Todo, type Val } from "@/content/site";

/** Kotak kuning untuk data yang belum diisi (sama seperti di mockup). */
export function Placeholder({ item }: { item: Todo }) {
  return (
    <span
      data-todo={item.todo}
      className="inline-block rounded-ctl border-[1.5px] border-dashed border-[#a67c00] bg-[#fff1bf] px-2 text-cap font-bold leading-6 text-[#4d3a00]"
    >
      {item.todo} · {item.label}
    </span>
  );
}

/** Menampilkan teks biasa, atau kotak kuning kalau datanya belum ada. */
export function V({ v }: { v: Rich | Val }) {
  const parts = Array.isArray(v) ? v : [v];
  return (
    <>
      {parts.map((p, i) =>
        isTodo(p) ? <Placeholder key={i} item={p} /> : <span key={i}>{p}</span>,
      )}
    </>
  );
}

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1280px] px-6 md:px-8 lg:px-16 ${className}`}>
      {children}
    </div>
  );
}

/**
 * Grid 12 kolom (24px antarkolom) mulai lebar desktop (lg, 1024px).
 * Di bawahnya semua isi menumpuk satu kolom. Setiap anak wajib diberi lg:col-span-*.
 */
export const grid = "grid grid-cols-1 gap-x-6 gap-y-8 lg:grid-cols-12";

/** Jarak antarbagian yang sama di seluruh situs: 64px di HP, 96px di desktop. */
export const section = "py-24 md:py-40";

/** Label kecil berhuruf kapital di atas judul bagian. */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`m-0 text-cap tracking-[0.16em] text-sand uppercase ${className}`}>{children}</p>;
}

/**
 * Judul bagian sinematik: serif besar, Title Case sesuai PUEBI
 * (setiap kata berhuruf kapital kecuali kata tugas seperti di, dan, yang).
 */
export function Title({
  children,
  as: Tag = "h2",
  className = "",
}: {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return <Tag className={`m-0 font-serif text-title font-medium text-sand-soft ${className}`}>{children}</Tag>;
}

export function SectionTitle({
  children,
  as: Tag = "h2",
  className = "",
}: {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <Tag
      className={`font-serif text-h3 font-semibold text-brown md:text-h2 ${className}`}
    >
      {children}
    </Tag>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "sand" | "outline-light" | "line";
  className?: string;
  external?: boolean;
};

export function Button({
  href,
  children,
  variant = "solid",
  className = "",
  external,
}: ButtonProps) {
  const styles = {
    solid: "bg-brown text-paper hover:bg-brown-deep",
    outline: "border-[1.5px] border-brown text-brown hover:bg-brown hover:text-paper",
    sand: "bg-sand text-night hover:bg-[#f1dfba]",
    "outline-light": "border border-sand-soft/50 text-sand-soft hover:bg-sand-soft hover:text-night",
    line: "!px-0 text-sand-soft underline underline-offset-[6px] hover:text-sand",
  }[variant];
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-center text-body font-semibold no-underline transition-colors duration-300 ${styles} ${className}`}
    >
      {children}
    </a>
  );
}

export function ChatIcon({ className = "h-[18px] w-[18px]" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.4 8.4 0 0 1-12.6 7.3L3 20l1.3-5A8.4 8.4 0 1 1 21 11.5z" />
    </svg>
  );
}

export function IllustrationTag({ children }: { children: ReactNode }) {
  return (
    <span className="absolute bottom-3 left-3 z-10 rounded-full bg-[rgba(30,20,12,0.75)] px-3 py-1 text-cap text-paper">
      {children}
    </span>
  );
}
