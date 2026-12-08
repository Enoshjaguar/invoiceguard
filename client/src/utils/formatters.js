
export const formatCurrency = (amount, currency = "INR") => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2
  }).format(amount || 0);
};

export const formatDate = (date) => {
  if (!date) return "—";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
};

export const getStatusClass = (status) => {
  switch (status) {
    case "approved":
      return "approved";

    case "needs_review":
      return "needs-review";

    case "rejected":
      return "rejected";

    default:
      return "pending";
  }
};
