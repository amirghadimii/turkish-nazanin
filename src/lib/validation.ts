export function normalizeDigits(value: string) {
  return value.replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))).replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
}

export function normalizePhone(value: unknown) {
  return normalizeDigits(String(value ?? "")).trim().replace(/[−–]/g, "-");
}

export function isValidPhone(phone: string) {
  return /^(?:\+|00)?\d[\d\s-]{8,16}$/.test(phone);
}
