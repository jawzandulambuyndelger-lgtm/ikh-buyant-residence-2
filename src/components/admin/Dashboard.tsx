import Link from "next/link";
import { ArrowUpRight, CheckCheck, ClipboardList, Inbox, MailPlus, PhoneCall } from "lucide-react";
import { formatInquiryDate, STATUS_LABELS, type InquiryList } from "@/lib/inquiries";
import styles from "./admin.module.css";

export function StatusBadge({ status }: { status: keyof typeof STATUS_LABELS }) {
  return <span className={styles.status} data-status={status}>{STATUS_LABELS[status]}</span>;
}

export function Dashboard({ data }: { data: InquiryList }) {
  const metrics = [
    { label: "Нийт хүсэлт", value: data.stats.total, icon: ClipboardList, note: "Бүх хэрэглэгчдийн хүсэлт" },
    { label: "Шинэ хүсэлт", value: data.stats.new, icon: MailPlus, note: "Холбогдох шаардлагатай" },
    { label: "Холбогдсон", value: data.stats.contacted, icon: PhoneCall, note: "Харилцаа үүсгэсэн хэрэглэгч" },
    { label: "Гэрээ байгуулсан", value: data.stats.completed, icon: CheckCheck, note: "Амжилттай шийдвэрлэсэн" },
  ];
  return <>
    <div className={styles.pageHeading}><div><p className={styles.eyebrow}>ИХ БУЯНТ РЕЗИДЕНС-2</p><h1 className={styles.title}>Хяналтын самбар</h1><p className={styles.subtitle}>Хэрэглэгчдийн хүсэлт болон борлуулалтын явц.</p></div><Link href="/admin/inquiries" className={styles.button}>Бүх хүсэлт<ArrowUpRight size={16} /></Link></div>
    <div className={styles.stats}>{metrics.map((metric) => <div key={metric.label} className={styles.stat}><div className={styles.statIcon}><span>{metric.label}</span><metric.icon size={20} strokeWidth={1.5} /></div><div className={styles.statValue}>{metric.value.toLocaleString("en-US")}</div><p className={styles.statNote}>{metric.note}</p></div>)}</div>
    <section className={styles.panel} aria-labelledby="recent-inquiries"><div className={styles.panelHeading}><h2 id="recent-inquiries">Сүүлд ирсэн хүсэлтүүд</h2><Link href="/admin/inquiries" className={styles.textLink}>Бүгдийг харах<ArrowUpRight size={14} /></Link></div>
      {data.inquiries.length === 0 ? <div className={styles.empty}><Inbox size={35} strokeWidth={1.2} /><h3>Одоогоор хүсэлт ирээгүй байна</h3><p>Хэрэглэгчдийн илгээсэн хүсэлтүүд энд харагдана.</p></div> : <div className={styles.tableWrap}><table className={styles.table}><thead><tr><th>Хэрэглэгч</th><th>Утас</th><th>Байрны төрөл</th><th>Ирсэн огноо</th><th>Төлөв</th><th><span className="sr-only">Үйлдэл</span></th></tr></thead><tbody>{data.inquiries.map((inquiry) => <tr key={inquiry.id}><td className={styles.customerName}>{inquiry.name}</td><td><a className={styles.phone} href={`tel:${inquiry.phone.replace(/[^+\d]/g, "")}`}>{inquiry.phone}</a></td><td>{inquiry.apartmentType ? `${inquiry.apartmentType} · ${inquiry.apartmentArea?.toFixed(2)} м²` : "Сонгоогүй"}</td><td className={styles.muted}>{formatInquiryDate(inquiry.createdAt)}</td><td><StatusBadge status={inquiry.status} /></td><td><Link className={styles.textLink} href={`/admin/inquiries?inquiry=${inquiry.id}`} aria-label={`${inquiry.name} хүсэлтийг харах`}>Дэлгэрэнгүй<ArrowUpRight size={13} /></Link></td></tr>)}</tbody></table></div>}
    </section>
    {data.stats.cancelled > 0 && <p className={styles.subtitle}>Цуцалсан хүсэлт · {data.stats.cancelled}</p>}
  </>;
}
