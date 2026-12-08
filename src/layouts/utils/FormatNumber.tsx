function FormatNumber(x?: number | null): string {
  if (x === undefined || x === null || Number.isNaN(x)) {
    return "0";
  }
  return x.toLocaleString("vi-VN");
}

export default FormatNumber;
