export const formatPlural = (size: number, label: string) => {
  if (size <= 1) return label;

  if (label.toLowerCase().endsWith("l")) {
    return label.slice(0, -1) + "is";
  }
  return `${label}s`;
};
