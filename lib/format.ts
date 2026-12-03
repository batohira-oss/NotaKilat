export const formatRupiah = (value: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(Number.isFinite(value) ? value : 0);

export const today = () => new Date().toISOString().slice(0, 10);

export const generateInvoiceNumber = () => {
  const n = new Date();
  const s = `${n.getFullYear()}${String(n.getMonth() + 1).padStart(2, "0")}${String(n.getDate()).padStart(2, "0")}`;
  return `NK-${s}-${Math.floor(1000 + Math.random() * 9000)}`;
};
