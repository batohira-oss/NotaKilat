"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Plus, Trash2, Printer, ImageDown, FileDown, Share2, Save } from "lucide-react";
import type { CategoryConfig, InvoiceItem, InvoiceState } from "@/lib/types";
import { formatRupiah, generateInvoiceNumber, today } from "@/lib/format";
import { supabase, isSupabaseConfigured } from "@/lib/supabaseClient";

const emptyItem = (): InvoiceItem => ({
  id: Math.random().toString(36).slice(2),
  name: "",
  qty: 1,
  unit: "pcs",
  price: 0,
  discount: 0
});

const inputClass = "w-full rounded-xl border border-earth-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-earth-500";
const btnClass = "flex items-center gap-2 rounded-full border border-earth-300 px-5 py-2.5 text-sm font-semibold hover:bg-earth-100";

export default function Generator({ category }: { category?: CategoryConfig }) {
  const previewRef = useRef<HTMLDivElement>(null);
  const [saveMessage, setSaveMessage] = useState("");
  const [state, setState] = useState<InvoiceState>({
    businessName: "", logoText: "", address: "", whatsapp: "",
    invoiceNumber: "", date: "",
    customerName: "", customerPhone: "", customerAddress: "",
    items: [emptyItem()], taxPercent: 0,
    paymentMethod: "Cash", amountPaid: 0, paymentStatus: "Lunas",
    notes: "", details: {}
  });

  useEffect(() => {
    setState((p) => ({ ...p, invoiceNumber: generateInvoiceNumber(), date: today() }));
  }, []);

  const update = (patch: Partial<InvoiceState>) => setState((p) => ({ ...p, ...patch }));
  const updateDetail = (key: string, value: string) => setState((p) => ({ ...p, details: { ...p.details, [key]: value } }));
  const updateItem = (id: string, patch: Partial<InvoiceItem>) =>
    setState((p) => ({ ...p, items: p.items.map((i) => (i.id === id ? { ...i, ...patch } : i)) }));
  const addItem = () => setState((p) => ({ ...p, items: [...p.items, emptyItem()] }));
  const removeItem = (id: string) => setState((p) => ({ ...p, items: p.items.filter((i) => i.id !== id) }));

  const lineTotal = (i: InvoiceItem) => (Number(i.qty) || 0) * (Number(i.price) || 0) - (Number(i.discount) || 0);

  const totals = useMemo(() => {
    const subtotal = state.items.reduce((s, i) => s + lineTotal(i), 0);
    const tax = (subtotal * (Number(state.taxPercent) || 0)) / 100;
    const total = subtotal + tax;
    const paid = Number(state.amountPaid) || 0;
    return {
      subtotal, tax, total, paid,
      change: state.paymentMethod === "Cash" ? Math.max(paid - total, 0) : 0,
      remaining: state.paymentStatus === "DP" ? Math.max(total - paid, 0) : 0
    };
  }, [state.items, state.taxPercent, state.amountPaid, state.paymentMethod, state.paymentStatus]);

  const capture = async () => {
    const html2canvas = (await import("html2canvas")).default;
    return html2canvas(previewRef.current as HTMLElement, { scale: 2, backgroundColor: "#ffffff" });
  };

  const exportImage = async () => {
    if (!previewRef.current) return;
    const canvas = await capture();
    const a = document.createElement("a");
    a.download = `nota-${state.invoiceNumber}.png`;
    a.href = canvas.toDataURL("image/png");
    a.click();
  };

  const exportPdf = async () => {
    if (!previewRef.current) return;
    const canvas = await capture();
    const { jsPDF } = await import("jspdf");
    const pdf = new jsPDF({ unit: "pt", format: "a4" });
    const w = pdf.internal.pageSize.getWidth() - 40;
    const h = (canvas.height * w) / canvas.width;
    pdf.addImage(canvas.toDataURL("image/png"), "PNG", 20, 20, w, h);
    pdf.save(`nota-${state.invoiceNumber}.pdf`);
  };

  const shareWhatsApp = () => {
    const lines = [
      `*${state.businessName || "NotaKilat"}*`,
      `No. Nota: ${state.invoiceNumber}`,
      `Tanggal: ${state.date}`,
      state.customerName ? `Pelanggan: ${state.customerName}` : "",
      ...state.items.filter((i) => i.name).map((i) => `${i.name} - ${i.qty} ${i.unit} x ${formatRupiah(i.price)} = ${formatRupiah(lineTotal(i))}`),
      `Subtotal: ${formatRupiah(totals.subtotal)}`,
      totals.tax ? `Pajak: ${formatRupiah(totals.tax)}` : "",
      `Total: ${formatRupiah(totals.total)}`,
      `Status: ${state.paymentStatus}`,
      state.notes ? `Catatan: ${state.notes}` : ""
    ].filter(Boolean);
    const phone = state.customerPhone.replace(/[^0-9]/g, "").replace(/^0/, "62");
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank");
  };

  const saveInvoice = async () => {
    if (!isSupabaseConfigured) { setSaveMessage("Supabase belum dikonfigurasi (.env.local)."); return; }
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) { setSaveMessage("Silakan masuk untuk menyimpan nota."); return; }
    const res = await fetch("/api/invoices", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}` },
      body: JSON.stringify({ categorySlug: category?.slug || "umum", invoiceNumber: state.invoiceNumber, total: totals.total, payload: state })
    });
    const json = await res.json();
    setSaveMessage(res.ok ? `Nota tersimpan. Kuota bulan ini: ${json.used}/${json.limit}.` : json.error);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="no-print space-y-6">
        <div className="rounded-2xl border border-earth-200 bg-white p-6">
          <h2 className="text-lg font-semibold">Informasi Usaha</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <input className={inputClass} placeholder="Nama usaha" value={state.businessName} onChange={(e) => update({ businessName: e.target.value })} />
            <input className={inputClass} placeholder="Inisial logo (mis. LB)" maxLength={3} value={state.logoText} onChange={(e) => update({ logoText: e.target.value })} />
            <input className={inputClass} placeholder="Alamat usaha" value={state.address} onChange={(e) => update({ address: e.target.value })} />
            <input className={inputClass} placeholder="Nomor WhatsApp usaha" value={state.whatsapp} onChange={(e) => update({ whatsapp: e.target.value })} />
            <input className={inputClass} placeholder="Nomor nota" value={state.invoiceNumber} onChange={(e) => update({ invoiceNumber: e.target.value })} />
            <input type="date" className={inputClass} value={state.date} onChange={(e) => update({ date: e.target.value })} />
          </div>
        </div>

        <div className="rounded-2xl border border-earth-200 bg-white p-6">
          <h2 className="text-lg font-semibold">Informasi Pelanggan</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <input className={inputClass} placeholder="Nama pelanggan" value={state.customerName} onChange={(e) => update({ customerName: e.target.value })} />
            <input className={inputClass} placeholder="Nomor telepon" value={state.customerPhone} onChange={(e) => update({ customerPhone: e.target.value })} />
            <input className={`${inputClass} sm:col-span-2`} placeholder="Alamat pelanggan (opsional)" value={state.customerAddress} onChange={(e) => update({ customerAddress: e.target.value })} />
          </div>
        </div>

        {category && (
          <div className="rounded-2xl border border-earth-200 bg-white p-6">
            <h2 className="text-lg font-semibold">Detail {category.name}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {category.fields.map((f) => (
                <div key={f.key}>
                  <label className="mb-1 block text-sm text-earth-700">{f.label}</label>
                  {f.type === "select" ? (
                    <select className={inputClass} value={state.details[f.key] || ""} onChange={(e) => updateDetail(f.key, e.target.value)}>
                      <option value="">Pilih</option>
                      {f.options?.map((o) => <option key={o} value={o}>{o}</option>)}
                    </select>
                  ) : (
                    <input type={f.type} className={inputClass} placeholder={f.placeholder} value={state.details[f.key] || ""} onChange={(e) => updateDetail(f.key, e.target.value)} />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="rounded-2xl border border-earth-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Rincian Transaksi</h2>
            <button onClick={addItem} className="flex items-center gap-2 rounded-full bg-earth-600 px-4 py-2 text-sm font-semibold text-white"><Plus size={16} />Tambah Item</button>
          </div>
          <div className="mt-4 space-y-4">
            {state.items.map((item, idx) => (
              <div key={item.id} className="rounded-xl border border-earth-200 p-4">
                <div className="flex justify-between">
                  <span className="text-sm font-semibold">Item {idx + 1}</span>
                  {state.items.length > 1 && (
                    <button onClick={() => removeItem(item.id)} aria-label="Hapus item" className="text-earth-700"><Trash2 size={18} /></button>
                  )}
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-5">
                  <input className={`${inputClass} sm:col-span-2`} placeholder="Nama produk/jasa" value={item.name} onChange={(e) => updateItem(item.id, { name: e.target.value })} />
                  <input type="number" min={0} className={inputClass} placeholder="Jumlah" value={item.qty} onChange={(e) => updateItem(item.id, { qty: Number(e.target.value) })} />
                  <input className={inputClass} placeholder="Satuan" value={item.unit} onChange={(e) => updateItem(item.id, { unit: e.target.value })} />
                  <input type="number" min={0} className={inputClass} placeholder="Harga satuan" value={item.price} onChange={(e) => updateItem(item.id, { price: Number(e.target.value) })} />
                  <input type="number" min={0} className={`${inputClass} sm:col-span-2`} placeholder="Diskon item (Rp)" value={item.discount} onChange={(e) => updateItem(item.id, { discount: Number(e.target.value) })} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm text-earth-700">Pajak (%) - opsional</label>
              <input type="number" min={0} className={inputClass} value={state.taxPercent} onChange={(e) => update({ taxPercent: Number(e.target.value) })} />
            </div>
            <div>
              <label className="mb-1 block text-sm text-earth-700">Metode pembayaran</label>
              <select className={inputClass} value={state.paymentMethod} onChange={(e) => update({ paymentMethod: e.target.value })}>
                {["Cash", "Transfer", "QRIS"].map((m) => <option key={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm text-earth-700">Uang diterima</label>
              <input type="number" min={0} className={inputClass} value={state.amountPaid} onChange={(e) => update({ amountPaid: Number(e.target.value) })} />
            </div>
            <div>
              <label className="mb-1 block text-sm text-earth-700">Status pembayaran</label>
              <select className={inputClass} value={state.paymentStatus} onChange={(e) => update({ paymentStatus: e.target.value })}>
                {["Lunas", "Belum Lunas", "DP"].map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <textarea className={`${inputClass} sm:col-span-2`} placeholder="Catatan tambahan" value={state.notes} onChange={(e) => update({ notes: e.target.value })} />
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button onClick={saveInvoice} className="flex items-center gap-2 rounded-full bg-earth-800 px-5 py-2.5 text-sm font-semibold text-white"><Save size={16} />Simpan Nota</button>
          <button onClick={() => window.print()} className={btnClass}><Printer size={16} />Cetak</button>
          <button onClick={exportImage} className={btnClass}><ImageDown size={16} />PNG</button>
          <button onClick={exportPdf} className={btnClass}><FileDown size={16} />PDF</button>
          <button onClick={shareWhatsApp} className={btnClass}><Share2 size={16} />WhatsApp</button>
        </div>
        {saveMessage && <p className="text-sm text-earth-700">{saveMessage}</p>}
      </div>

      <div>
        <div ref={previewRef} className="invoice-print rounded-2xl border border-earth-200 bg-white p-6 shadow-sm">
          <div className="flex justify-between gap-4">
            <div className="flex gap-3">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-earth-600 font-bold text-white">{state.logoText || "N"}</div>
              <div>
                <div className="font-bold">{state.businessName || "Nama Usaha"}</div>
                <div className="text-xs text-earth-700">{state.address || "Alamat usaha"}</div>
                <div className="text-xs text-earth-700">{state.whatsapp || "Nomor WhatsApp"}</div>
              </div>
            </div>
            <div className="text-right text-xs text-earth-700">
              <div className="font-semibold text-ink">{state.invoiceNumber}</div>
              <div>{state.date}</div>
            </div>
          </div>
          <div className="mt-6 rounded-xl bg-earth-50 p-4 text-sm">
            <div className="font-semibold">Pelanggan</div>
            <div className="mt-1 text-earth-700">{state.customerName || "-"}</div>
            <div className="text-earth-700">{state.customerPhone || "-"}</div>
            {state.customerAddress && <div className="text-earth-700">{state.customerAddress}</div>}
          </div>
          {category && (
            <div className="mt-4 rounded-xl border border-earth-200 p-4 text-sm">
              <div className="font-semibold">Detail {category.name}</div>
              <div className="mt-2 space-y-1">
                {category.fields.map((f) => (
                  <div key={f.key} className="flex justify-between gap-4">
                    <span className="text-earth-700">{f.label}</span>
                    <span className="text-right">{state.details[f.key] || "-"}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          <table className="mt-6 w-full text-sm">
            <thead>
              <tr className="border-b border-earth-200 text-left text-earth-700">
                <th className="pb-2">Item</th>
                <th className="pb-2 text-right">Qty</th>
                <th className="pb-2 text-right">Harga</th>
                <th className="pb-2 text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {state.items.map((i) => (
                <tr key={i.id} className="border-b border-earth-100">
                  <td className="py-2">{i.name || "-"}{i.discount > 0 && <div className="text-xs text-earth-700">Diskon {formatRupiah(i.discount)}</div>}</td>
                  <td className="py-2 text-right">{i.qty} {i.unit}</td>
                  <td className="py-2 text-right">{formatRupiah(i.price)}</td>
                  <td className="py-2 text-right">{formatRupiah(lineTotal(i))}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-6 space-y-2 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><span>{formatRupiah(totals.subtotal)}</span></div>
            <div className="flex justify-between"><span>Pajak ({state.taxPercent || 0}%)</span><span>{formatRupiah(totals.tax)}</span></div>
            <div className="flex justify-between border-t border-earth-200 pt-2 text-lg font-bold"><span>Total</span><span>{formatRupiah(totals.total)}</span></div>
            <div className="flex justify-between"><span>Metode</span><span>{state.paymentMethod}</span></div>
            <div className="flex justify-between"><span>Status</span><span>{state.paymentStatus}</span></div>
            <div className="flex justify-between"><span>Diterima</span><span>{formatRupiah(totals.paid)}</span></div>
            {state.paymentMethod === "Cash" && <div className="flex justify-between"><span>Kembalian</span><span>{formatRupiah(totals.change)}</span></div>}
            {state.paymentStatus === "DP" && <div className="flex justify-between"><span>Sisa pembayaran</span><span>{formatRupiah(totals.remaining)}</span></div>}
          </div>
          {state.notes && <div className="mt-4 rounded-xl bg-earth-50 p-3 text-sm text-earth-700">{state.notes}</div>}
        </div>
      </div>
    </div>
  );
}
