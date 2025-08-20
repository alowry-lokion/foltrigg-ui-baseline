import { Case, Document } from "@/lib/types";

/**
 * Get the color classes for case status badges
 */
export function getCaseStatusColor(status: Case["status"]): string {
  switch (status) {
    case "Active":
      return "bg-green-100 text-green-800 hover:bg-green-200";
    case "Upcoming":
      return "bg-amber-100 text-amber-800 hover:bg-amber-200";
    case "Urgent":
      return "bg-red-100 text-red-800 hover:bg-red-200";
    case "Closed":
      return "bg-slate-100 text-slate-800 hover:bg-slate-200";
    default:
      return "bg-slate-100 text-slate-800 hover:bg-slate-200";
  }
}

/**
 * Get the color classes for document status badges
 */
export function getDocumentStatusColor(status: Document["status"]): string {
  switch (status) {
    case "Processed":
      return "bg-green-100 text-green-800";
    case "Processing":
      return "bg-amber-100 text-amber-800";
    case "Failed":
      return "bg-red-100 text-red-800";
    default:
      return "bg-slate-100 text-slate-800";
  }
}

/**
 * Get the color classes for file type badges
 */
export function getFileTypeColor(fileType: string): string {
  switch (fileType) {
    case "PDF":
      return "bg-red-100 text-red-800";
    case "DOCX":
      return "bg-blue-100 text-blue-800";
    case "TXT":
      return "bg-slate-100 text-slate-800";
    case "MP3":
      return "bg-purple-100 text-purple-800";
    case "MP4":
      return "bg-pink-100 text-pink-800";
    default:
      return "bg-slate-100 text-slate-800";
  }
}

/**
 * Get a generic status color for string-based statuses
 */
export function getGenericStatusColor(status: string): string {
  switch (status.toLowerCase()) {
    case "active":
    case "processed":
    case "completed":
    case "success":
      return "bg-green-100 text-green-800";
    case "upcoming":
    case "processing":
    case "pending":
    case "warning":
      return "bg-amber-100 text-amber-800";
    case "urgent":
    case "failed":
    case "error":
    case "critical":
      return "bg-red-100 text-red-800";
    case "closed":
    case "inactive":
    case "disabled":
      return "bg-slate-100 text-slate-800";
    default:
      return "bg-slate-100 text-slate-800";
  }
}