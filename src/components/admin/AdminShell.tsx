"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ClipboardList, LayoutDashboard, LogOut, Menu, ShieldCheck, X } from "lucide-react";
import styles from "./admin.module.css";

export function AdminBrand() {
  return <div className={styles.brand}><Image src="/images/01_logo_main_navy.webp" alt="Их Буянт Резиденс-2" width={42} height={42} priority /><div><strong>IKH BUYANT</strong><span>RESIDENCE — 2 · ADMIN</span></div></div>;
}

export function AdminShell({ children, username }: { children: React.ReactNode; username: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");
  const menu = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const sidebar = useRef<HTMLElement>(null);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 900px)");
    const update = () => { setMobile(media.matches); if (!media.matches) setOpen(false); };
    update(); media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const overflow = document.body.style.overflow;
    const previous = menu.current;
    document.body.style.overflow = "hidden";
    close.current?.focus();
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "Tab") {
        const elements = sidebar.current?.querySelectorAll<HTMLElement>("a[href], button:not(:disabled)");
        if (!elements?.length) return;
        const first = elements[0], last = elements[elements.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", escape);
    return () => { document.body.style.overflow = overflow; document.removeEventListener("keydown", escape); previous?.focus(); };
  }, [open]);

  async function logout() {
    setLoggingOut(true); setError("");
    try {
      const response = await fetch("/api/admin/logout", { method: "POST" });
      if (!response.ok && response.status !== 401) throw new Error();
      // Full navigation drops all customer data held by the client router cache.
      window.location.replace("/admin/login");
    } catch { setError("Системээс гарч чадсангүй. Дахин оролдоно уу."); setLoggingOut(false); }
  }

  return <div className={styles.root}>
    {open && <button className={styles.sidebarBackdrop} aria-label="Цэс хаах" onClick={() => setOpen(false)} />}
    <aside ref={sidebar} className={`${styles.sidebar} ${open ? styles.open : ""}`} aria-label="Админ цэс" aria-hidden={mobile && !open ? true : undefined} inert={mobile && !open ? true : undefined}>
      <button ref={close} className={styles.closeMenu} aria-label="Цэс хаах" onClick={() => setOpen(false)}><X size={18} /></button>
      <AdminBrand />
      <nav className={styles.nav}>
        <Link href="/admin" className={pathname === "/admin" ? styles.active : ""} aria-current={pathname === "/admin" ? "page" : undefined}><LayoutDashboard size={17} />Хяналтын самбар</Link>
        <Link href="/admin/inquiries" className={pathname.startsWith("/admin/inquiries") ? styles.active : ""} aria-current={pathname.startsWith("/admin/inquiries") ? "page" : undefined}><ClipboardList size={17} />Хэрэглэгчдийн хүсэлт</Link>
      </nav>
      <div className={styles.sidebarFoot}>
        <Link href="/" target="_blank" rel="noopener noreferrer"><ArrowUpRight size={16} />Вэбсайт руу очих</Link>
        <button type="button" onClick={logout} disabled={loggingOut}><LogOut size={16} />{loggingOut ? "Гарч байна…" : "Системээс гарах"}</button>
        {error && <p role="alert">{error}</p>}
        <div className={styles.account}>Администратор<strong>{username}</strong></div>
      </div>
    </aside>
    <div className={styles.main} inert={mobile && open ? true : undefined}>
      <header className={styles.topbar}><div><button ref={menu} className={styles.menuButton} onClick={() => setOpen(!open)} aria-label="Админ цэс нээх" aria-expanded={open}><Menu size={21} /></button><p>Борлуулалтын удирдлага</p></div><div className={styles.privateBadge}><ShieldCheck size={15} /><span>Зөвхөн эрх бүхий хэрэглэгч</span></div></header>
      <main className={styles.content}>{children}</main>
    </div>
  </div>;
}
