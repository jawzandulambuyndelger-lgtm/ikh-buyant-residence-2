"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, LockKeyhole } from "lucide-react";
import { AdminBrand } from "./AdminShell";
import styles from "./admin.module.css";

export function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (pending) return;
    setPending(true); setError("");
    try {
      const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username, password }) });
      const result = await response.json();
      if (!response.ok) { setError(result.error || "Нэвтэрч чадсангүй."); setPending(false); return; }
      setPassword("");
      window.location.replace("/admin");
    } catch { setError("Сервертэй холбогдож чадсангүй. Дахин оролдоно уу."); setPending(false); }
  }
  return <main className={`${styles.root} ${styles.login}`}>
    <div className={styles.loginVisual}><AdminBrand /><div className={styles.loginStatement}><p className={styles.eyebrow}>БОРЛУУЛАЛТЫН УДИРДЛАГА</p><h1>Шинэ амьдралын<br /><span>эхлэл бүрийг.</span></h1><p>Хэрэглэгчдийн хүсэлт, харилцаа болон борлуулалтын явцыг нэг дороос удирдана.</p></div><p className={styles.loginFoot}>IKH BUYANT RESIDENCE-2 · НИСЭХИЙН ДЭНЖ</p></div>
    <div className={styles.loginPanel}><div className={styles.loginForm}><div className={styles.lockMark}><LockKeyhole size={23} strokeWidth={1.5} /></div><h2>Админ нэвтрэх</h2><p>Нэвтрэх нэр, нууц үгээ оруулна уу.</p>
      {error && <div role="alert" className={`${styles.notice} ${styles.error}`}>{error}</div>}
      <form onSubmit={submit}>
        <div><label className={styles.label} htmlFor="admin-username">Нэвтрэх нэр</label><input id="admin-username" className={styles.input} autoComplete="username" maxLength={100} required value={username} onChange={(event) => setUsername(event.target.value)} disabled={pending} /></div>
        <div><label className={styles.label} htmlFor="admin-password">Нууц үг</label><input id="admin-password" className={styles.input} type="password" autoComplete="current-password" maxLength={512} required value={password} onChange={(event) => setPassword(event.target.value)} disabled={pending} /></div>
        <button className={styles.button} disabled={pending}>{pending ? "Нэвтэрч байна…" : "Нэвтрэх"}<ArrowRight size={16} /></button>
      </form>
      <Link href="/" className={styles.loginBack}><ArrowLeft size={14} />Вэбсайт руу буцах</Link>
    </div></div>
  </main>;
}
