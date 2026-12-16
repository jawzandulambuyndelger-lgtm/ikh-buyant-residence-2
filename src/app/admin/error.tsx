"use client";

import Link from "next/link";
import styles from "@/components/admin/admin.module.css";

export default function AdminError({ reset }: { reset: () => void }) {
  return <div className={styles.root}><main className={styles.content}><h1 className={styles.title}>Мэдээлэл ачаалж чадсангүй</h1><p className={styles.subtitle}>Сервертэй холбогдож чадсангүй. Дахин оролдоно уу.</p><div className={styles.modalActions}><Link className={styles.secondary} href="/admin/login">Нэвтрэх хуудас</Link><button className={styles.button} onClick={reset}>Дахин оролдох</button></div></main></div>;
}
