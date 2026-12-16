"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, Eye, Inbox, RefreshCw, Search, Trash2 } from "lucide-react";
import { INQUIRY_STATUSES, STATUS_LABELS, formatInquiryDate, type Inquiry, type InquiryList, type InquiryStatus } from "@/lib/inquiries";
import { Modal } from "./Modal";
import { StatusBadge } from "./Dashboard";
import styles from "./admin.module.css";

async function adminFetch(url: string, options?: RequestInit) {
  const response = await fetch(url, { cache: "no-store", ...options });
  if (response.status === 401) { window.location.replace("/admin/login"); throw new Error("Нэвтрэх хугацаа дууссан байна."); }
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "Хүсэлтийг боловсруулж чадсангүй.");
  return result;
}

export function InquiryManager({ initial }: { initial: InquiryList }) {
  const params = useSearchParams();
  const [data, setData] = useState(initial);
  const [query, setQuery] = useState("");
  const [apartment, setApartment] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [revision, setRevision] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(params.get("inquiry"));
  const [detail, setDetail] = useState<Inquiry | null>(null);
  const [detailError, setDetailError] = useState("");
  const [nextStatus, setNextStatus] = useState<InquiryStatus>("new");
  const [deleting, setDeleting] = useState<Inquiry | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true); setError("");
    const timer = window.setTimeout(async () => {
      try {
        const parameters = new URLSearchParams({ q: query, apartment, status, page: String(page) });
        const result = await adminFetch(`/api/admin/inquiries?${parameters}`, { signal: controller.signal });
        if (!controller.signal.aborted) setData(result);
      } catch (error) { if (!controller.signal.aborted) setError(error instanceof Error ? error.message : "Мэдээлэл ачаалж чадсангүй."); }
      finally { if (!controller.signal.aborted) setLoading(false); }
    }, 250);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [query, apartment, status, page, revision]);

  useEffect(() => {
    setDetail(null); setDetailError("");
    if (!selectedId) return;
    const controller = new AbortController();
    adminFetch(`/api/admin/inquiries/${encodeURIComponent(selectedId)}`, { signal: controller.signal })
      .then((result) => { if (!controller.signal.aborted) { setDetail(result.inquiry); setNextStatus(result.inquiry.status); } })
      .catch((error) => { if (!controller.signal.aborted) setDetailError(error.message); });
    return () => controller.abort();
  }, [selectedId]);

  async function saveStatus() {
    if (!detail || busy) return;
    setBusy(true); setDetailError("");
    try {
      const result = await adminFetch(`/api/admin/inquiries/${detail.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: nextStatus }) });
      setDetail(result.inquiry); setNotice("Хүсэлтийн төлөв шинэчлэгдлээ."); setRevision((value) => value + 1);
    } catch (error) { setDetailError((error as Error).message); }
    finally { setBusy(false); }
  }

  async function confirmDelete() {
    if (!deleting || busy) return;
    setBusy(true); setError("");
    try {
      await adminFetch(`/api/admin/inquiries/${deleting.id}`, { method: "DELETE" });
      setDeleting(null); setNotice("Хүсэлтийг устгалаа."); setRevision((value) => value + 1);
    } catch (error) { setError((error as Error).message); }
    finally { setBusy(false); }
  }

  return <>
    <div className={styles.pageHeading}><div><p className={styles.eyebrow}>ХЭРЭГЛЭГЧИЙН ХАРИЛЦАА</p><h1 className={styles.title}>Хэрэглэгчдийн хүсэлт</h1><p className={styles.subtitle}>Нийт {data.stats.total} хүсэлт · Шинэ {data.stats.new}</p></div><button className={styles.secondary} onClick={() => setRevision((value) => value + 1)} disabled={loading}><RefreshCw size={15} />Шинэчлэх</button></div>
    {notice && <p className={styles.notice} role="status">{notice}</p>}
    {error && <p className={`${styles.notice} ${styles.error}`} role="alert">{error}</p>}
    <section className={styles.panel} aria-label="Хүсэлтийн жагсаалт">
      <div className={styles.filters}>
        <div><label className={styles.label} htmlFor="inquiry-search">Нэр, утасны дугаараар хайх</label><div className={styles.search}><Search size={16} /><input id="inquiry-search" className={styles.input} placeholder="Хэрэглэгч хайх…" maxLength={100} value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} /></div></div>
        <div><label className={styles.label} htmlFor="filter-apartment">Байрны төрөл</label><select id="filter-apartment" className={styles.select} value={apartment} onChange={(event) => { setApartment(event.target.value); setPage(1); }}><option value="">Бүх төрөл</option>{["A", "B", "C", "D", "E", "F", "G"].map((type) => <option key={type} value={type}>{type} төрөл</option>)}</select></div>
        <div><label className={styles.label} htmlFor="filter-status">Хүсэлтийн төлөв</label><select id="filter-status" className={styles.select} value={status} onChange={(event) => { setStatus(event.target.value); setPage(1); }}><option value="">Бүх төлөв</option>{INQUIRY_STATUSES.map((value) => <option key={value} value={value}>{STATUS_LABELS[value]}</option>)}</select></div>
        <button className={styles.secondary} onClick={() => { setQuery(""); setApartment(""); setStatus(""); setPage(1); }}>Шүүлтүүр цэвэрлэх</button>
      </div>
      {loading && <div className={styles.loading} role="status">Хүсэлтүүдийг ачаалж байна…</div>}
      {data.inquiries.length === 0 ? <div className={styles.empty}><Inbox size={34} strokeWidth={1.3} /><h3>{query || apartment || status ? "Хайлтанд тохирох хүсэлт олдсонгүй" : "Одоогоор хүсэлт ирээгүй байна"}</h3><p>{query || apartment || status ? "Хайлтын үг эсвэл шүүлтүүрээ өөрчилнө үү." : "Хэрэглэгчдийн илгээсэн хүсэлтүүд энд бүртгэгдэнэ."}</p></div> : <div className={styles.tableWrap} aria-busy={loading}><table className={styles.table}><thead><tr><th>Хэрэглэгчийн нэр</th><th>Утас</th><th>Байрны төрөл</th><th>Талбай</th><th>Ирсэн огноо</th><th>Төлөв</th><th>Үйлдэл</th></tr></thead><tbody>{data.inquiries.map((inquiry) => <tr key={inquiry.id}>
        <td><span className={styles.customerName}>{inquiry.name}</span></td><td><a className={styles.phone} href={`tel:${inquiry.phone.replace(/[^+\d]/g, "")}`}>{inquiry.phone}</a></td><td>{inquiry.apartmentType ? `${inquiry.apartmentType} төрөл` : "Сонгоогүй"}</td><td>{inquiry.apartmentArea !== null ? `${inquiry.apartmentArea.toFixed(2)} м²` : "—"}</td><td className={styles.muted}>{formatInquiryDate(inquiry.createdAt)}</td><td><StatusBadge status={inquiry.status} /></td><td><div className={styles.actions}><button className={styles.iconButton} aria-label={`${inquiry.name} хүсэлтийг харах`} title="Дэлгэрэнгүй" onClick={() => setSelectedId(inquiry.id)}><Eye size={15} /></button><button className={`${styles.iconButton} ${styles.delete}`} aria-label={`${inquiry.name} хүсэлтийг устгах`} title="Устгах" onClick={() => { setDeleting(inquiry); setError(""); }}><Trash2 size={14} /></button></div></td>
      </tr>)}</tbody></table></div>}
      <div className={styles.pagination}><span>{data.total} хүсэлтээс {data.total ? (data.page - 1) * data.pageSize + 1 : 0}–{Math.min(data.page * data.pageSize, data.total)}</span><div><button className={styles.iconButton} aria-label="Өмнөх хуудас" disabled={loading || data.page <= 1} onClick={() => setPage(data.page - 1)}><ChevronLeft size={16} /></button><span>{data.page} / {Math.max(1, Math.ceil(data.total / data.pageSize))}</span><button className={styles.iconButton} aria-label="Дараагийн хуудас" disabled={loading || data.page * data.pageSize >= data.total} onClick={() => setPage(data.page + 1)}><ChevronRight size={16} /></button></div></div>
    </section>

    {selectedId && <Modal title="Хүсэлтийн дэлгэрэнгүй" onClose={() => setSelectedId(null)} busy={busy}>
      {detailError && <p className={`${styles.notice} ${styles.error}`} role="alert">{detailError}</p>}
      {!detail && !detailError && <p role="status" className={styles.subtitle}>Мэдээллийг ачаалж байна…</p>}
      {detail && <>
        <dl className={styles.details}><div><dt>Хэрэглэгчийн нэр</dt><dd>{detail.name}</dd></div><div><dt>Утасны дугаар</dt><dd><a className={styles.phone} href={`tel:${detail.phone.replace(/[^+\d]/g, "")}`}>{detail.phone}</a></dd></div><div><dt>Байрны төрөл</dt><dd>{detail.apartmentType ? `${detail.apartmentType} төрөл` : "Сонгоогүй"}</dd></div><div><dt>Талбай / Өрөө</dt><dd>{detail.apartmentArea !== null ? `${detail.apartmentArea.toFixed(2)} м² · ${detail.rooms} өрөө` : "—"}</dd></div><div><dt>Илгээсэн огноо · Улаанбаатар</dt><dd>{formatInquiryDate(detail.createdAt)}</dd></div><div><dt>Одоогийн төлөв</dt><dd><StatusBadge status={detail.status} /></dd></div><div><dt>Сүүлд шинэчилсэн</dt><dd>{formatInquiryDate(detail.updatedAt)}</dd></div></dl>
        <p className={styles.label}>Нэмэлт мэдээлэл</p><p className={styles.message}>{detail.message || "Нэмэлт мэдээлэл оруулаагүй."}</p>
        <div className={styles.statusEditor}><div><label className={styles.label} htmlFor="edit-inquiry-status">Төлөв өөрчлөх</label><select id="edit-inquiry-status" className={styles.select} value={nextStatus} disabled={busy} onChange={(event) => setNextStatus(event.target.value as InquiryStatus)}>{INQUIRY_STATUSES.map((value) => <option key={value} value={value}>{STATUS_LABELS[value]}</option>)}</select></div><button className={styles.button} onClick={saveStatus} disabled={busy || nextStatus === detail.status}>{busy ? "Хадгалж байна…" : "Төлөв хадгалах"}</button></div>
        <div className={styles.modalActions}><button className={styles.secondary} disabled={busy} onClick={() => { setSelectedId(null); setDeleting(detail); setError(""); }}><Trash2 size={14} />Хүсэлт устгах</button></div>
      </>}
    </Modal>}
    {deleting && <Modal title="Хүсэлт устгах уу?" onClose={() => setDeleting(null)} busy={busy}><p className={styles.confirmation}><strong>{deleting.name}</strong> хэрэглэгчийн хүсэлтийг бүрмөсөн устгах гэж байна. Энэ үйлдлийг буцаах боломжгүй.</p>{error && <p role="alert" className={`${styles.notice} ${styles.error}`}>{error}</p>}<div className={styles.modalActions}><button className={styles.secondary} disabled={busy} onClick={() => setDeleting(null)}>Болих</button><button className={styles.danger} disabled={busy} onClick={confirmDelete}>{busy ? "Устгаж байна…" : "Устгахыг батлах"}</button></div></Modal>}
  </>;
}
