import type { ReactNode } from "react";
import { isTodo, type Rich, type Todo, type Val } from "@/content/site";

/** Kotak kuning untuk data yang belum diisi (sama seperti di mockup). */
export function Placeholder({ item }: { item: Todo }) {
  return (
    <span
      data-todo={item.todo}
      className="inline-block rounded-md border-[1.5px] border-dashed border-[#a67c00] bg-[#fff1bf] px-2 text-[13px] font-bold leading-6 text-[#4d3a00]"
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
    <div className={`mx-auto w-full max-w-[1200px] px-5 md:px-10 lg:px-12 ${className}`}>
      {children}
    </div>
  );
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
      className={`font-serif text-[32px] font-semibold leading-[1.1] text-brown md:text-[44px] ${className}`}
    >
      {children}
    </Tag>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "sand" | "outline-light";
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
    sand: "bg-sand text-brown hover:bg-[#f1dfba]",
    "outline-light": "border-[1.5px] border-sand text-sand-soft hover:bg-sand hover:text-brown",
  }[variant];
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-3 text-center font-semibold no-underline transition-colors ${styles} ${className}`}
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
    <span className="absolute bottom-3 left-3 rounded-full bg-[rgba(30,20,12,0.75)] px-3 py-1 text-[13px] text-paper">
      {children}
    </span>
  );
}
