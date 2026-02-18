export const formatRupiah = (n) => {
  return "Rp " + n.toLocaleString("id-ID");
};

export const formatTime = (date) => {
  return date.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
};

export const formatDate = (date) => {
  return date.toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export const generateOrderId = (count) => {
  return "ORD-" + String(count).padStart(4, "0");
};
