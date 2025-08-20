import { BaseEntity } from "./table";

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

export interface Case extends BaseEntity {
  caseNumber: string;
  caseName: string;
  caseType: string;
  status: "Active" | "Upcoming" | "Urgent" | "Closed";
  description: string;
  trialDate?: Date;
  parties: string[];
  tags: string[];
}

export interface Document extends BaseEntity {
  fileName: string;
  type: "Inmate Calls" | "Witness Statements" | "Affidavit" | "Case Law" | "Evidence" | "Other";
  fileType: "PDF" | "DOCX" | "TXT" | "MP3" | "MP4";
  batchName?: string;
  status: "Processed" | "Processing" | "Failed";
  caseId: string;
  caseName: string;
  size?: number;
}

export interface Contact extends BaseEntity {
  name: string;
  role: string;
  description: string;
  notes?: string;
  caseId: string;
}

export interface AIInsight extends BaseEntity {
  title: string;
  excerpt: string;
  category: "Inmate Call" | "Document Analysis" | "Case Timeline" | "Evidence Review";
  caseId?: string;
  caseName?: string;
  timestamp: Date;
}

export interface Activity extends BaseEntity {
  action: "viewed_case" | "viewed_document" | "created_case" | "uploaded_document";
  description: string;
  userName: string;
  timestamp: Date;
  caseId?: string;
  documentId?: string;
}

export interface ChatMessage {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

export interface CaseLaw {
  id: string;
  title: string;
  citation: string;
  summary: string;
  relevance: string;
  caseId: string;
  addedAt: Date;
}

export interface NewsUpdate {
  id: string;
  title: string;
  source: string;
  summary: string;
  url: string;
  publishedAt: Date;
  caseId: string;
  relevanceScore: number;
}

export interface DashboardMetrics {
  activeCases: number;
  documentsProcessed: number;
  aiInsightsGenerated: number;
}