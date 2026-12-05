export const fmt = n => "₹" + Math.round(n).toLocaleString("en-IN");
export const isoDate = (d = new Date()) => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
