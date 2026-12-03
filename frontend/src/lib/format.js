const currency = new Intl.NumberFormat("en-PK", {
  style: "currency",
  currency: "PKR",
  maximumFractionDigits: 0,
});

export const formatCurrency = (n = 0) => currency.format(Number(n) || 0);

export const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })
    : "";

export const shortId = (id = "") => `#${String(id).slice(-6).toUpperCase()}`;
