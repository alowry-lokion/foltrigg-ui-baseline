import { format } from "date-fns";

/**
 * Format a date for display in tables and lists
 */
export function formatDate(date: Date, pattern: string = "MMM dd, yyyy"): string {
  return format(date, pattern);
}

/**
 * Format a date with time for detailed views
 */
export function formatDateTime(date: Date): string {
  return format(date, "MMM dd, yyyy 'at' h:mm a");
}

/**
 * Format a date for full display
 */
export function formatFullDate(date: Date): string {
  return format(date, "MMMM dd, yyyy");
}

/**
 * Format file size in human-readable format
 */
export function formatFileSize(bytes?: number): string {
  if (!bytes) return "—";
  
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + " " + sizes[i];
}

/**
 * Format a number with locale-specific formatting
 */
export function formatNumber(num: number): string {
  return num.toLocaleString();
}

/**
 * Format currency (if needed in the future)
 */
export function formatCurrency(amount: number, currency: string = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount);
}

/**
 * Truncate text with ellipsis
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + "...";
}

/**
 * Format case number with proper styling
 */
export function formatCaseNumber(caseNumber: string): string {
  return caseNumber.toUpperCase();
}