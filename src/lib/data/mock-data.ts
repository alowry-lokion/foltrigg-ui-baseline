import { Case, Document, Contact, AIInsight, Activity, DashboardMetrics, User, CaseLaw, NewsUpdate } from "../types";

export const mockUser: User = {
  id: "1",
  email: "john.doe@lawfirm.com",
  name: "John Doe",
  avatar: "JD"
};

export const mockCases: Case[] = [
  {
    id: "1",
    caseNumber: "BD3482",
    caseName: "State v. Johnson",
    caseType: "Criminal Defense",
    status: "Upcoming",
    description: "Criminal defense case involving alleged robbery charges. Client maintains innocence and claims alibi.",
    createdAt: new Date("2024-01-15"),
    trialDate: new Date("2024-09-15"),
    parties: ["State of California", "Marcus Johnson"],
    tags: ["UPCOMING", "HIGH PRIORITY"]
  },
  {
    id: "2",
    caseNumber: "CV7291",
    caseName: "Smith Industries v. TechCorp",
    caseType: "Corporate Litigation",
    status: "Active",
    description: "Contract dispute regarding software licensing agreement and intellectual property rights.",
    createdAt: new Date("2024-02-20"),
    trialDate: new Date("2024-11-30"),
    parties: ["Smith Industries LLC", "TechCorp Inc."],
    tags: ["CONTRACT DISPUTE"]
  },
  {
    id: "3",
    caseNumber: "PI9156",
    caseName: "Martinez v. City Hospital",
    caseType: "Personal Injury",
    status: "Closed",
    description: "Medical malpractice case settled out of court for $850,000.",
    createdAt: new Date("2023-08-10"),
    parties: ["Elena Martinez", "City General Hospital"],
    tags: ["SETTLED"]
  },
  {
    id: "4",
    caseNumber: "FM4738",
    caseName: "Thompson Family Trust",
    caseType: "Estate Planning",
    status: "Urgent",
    description: "Urgent estate planning matter requiring immediate trust documentation.",
    createdAt: new Date("2024-03-05"),
    parties: ["Thompson Family", "Estate Beneficiaries"],
    tags: ["URGENT", "ESTATE"]
  }
];

export const mockDocuments: Document[] = [
  {
    id: "1",
    fileName: "Police Report 001.pdf",
    type: "Evidence",
    fileType: "PDF",
    batchName: "Initial Discovery",
    status: "Processed",
    caseId: "1",
    caseName: "State v. Johnson",
    createdAt: new Date("2024-01-20"),
    size: 2340000
  },
  {
    id: "2",
    fileName: "Witness Statement - Jane Doe.docx",
    type: "Witness Statements",
    fileType: "DOCX",
    batchName: "Witness Collection",
    status: "Processed",
    caseId: "1",
    caseName: "State v. Johnson",
    createdAt: new Date("2024-01-22"),
    size: 850000
  },
  {
    id: "3",
    fileName: "Inmate Call Recording 2024-01-15.mp3",
    type: "Inmate Calls",
    fileType: "MP3",
    batchName: "Phone Records",
    status: "Processing",
    caseId: "1",
    caseName: "State v. Johnson",
    createdAt: new Date("2024-01-25"),
    size: 45600000
  },
  {
    id: "4",
    fileName: "Contract Amendment v3.pdf",
    type: "Evidence",
    fileType: "PDF",
    batchName: "Contract Documents",
    status: "Processed",
    caseId: "2",
    caseName: "Smith Industries v. TechCorp",
    createdAt: new Date("2024-02-25"),
    size: 1200000
  }
];

export const mockContacts: Contact[] = [
  {
    id: "1",
    name: "Marcus Johnson",
    role: "Defendant",
    description: "Primary defendant in criminal case",
    notes: "Cooperative, maintains innocence",
    caseId: "1"
  },
  {
    id: "2",
    name: "Detective Sarah Williams",
    role: "Investigating Officer",
    description: "Lead detective on the case",
    notes: "Key witness for prosecution",
    caseId: "1"
  },
  {
    id: "3",
    name: "Jane Smith",
    role: "Witness",
    description: "Eyewitness to alleged incident",
    caseId: "1"
  },
  {
    id: "4",
    name: "Robert Chen",
    role: "Legal Counsel",
    description: "Opposing counsel for TechCorp",
    notes: "Experienced in IP litigation",
    caseId: "2"
  }
];

export const mockAIInsights: AIInsight[] = [
  {
    id: "1",
    title: "Inconsistent Timeline in Witness Statements",
    excerpt: "Analysis reveals 3-hour discrepancy between witness accounts of the incident timing...",
    category: "Document Analysis",
    caseId: "1",
    caseName: "State v. Johnson",
    timestamp: new Date("2024-01-26T14:30:00")
  },
  {
    id: "2",
    title: "Inmate Call Reveals New Alibi Evidence",
    excerpt: "Phone conversation from January 15th contains reference to defendant being at work...",
    category: "Inmate Call",
    caseId: "1",
    caseName: "State v. Johnson",
    timestamp: new Date("2024-01-25T16:45:00")
  },
  {
    id: "3",
    title: "Contract Clause Violation Pattern Detected",
    excerpt: "Repeated instances of clause 7.2 violations found across multiple documents...",
    category: "Document Analysis",
    caseId: "2",
    caseName: "Smith Industries v. TechCorp",
    timestamp: new Date("2024-02-28T11:20:00")
  },
  {
    id: "4",
    title: "Evidence Chain of Custody Gap",
    excerpt: "12-hour gap identified in evidence handling documentation...",
    category: "Evidence Review",
    caseId: "1",
    caseName: "State v. Johnson",
    timestamp: new Date("2024-01-24T09:15:00")
  }
];

export const mockActivities: Activity[] = [
  {
    id: "1",
    action: "viewed_case",
    description: "Viewed case details for State v. Johnson",
    userName: "John Doe",
    timestamp: new Date("2024-01-26T15:30:00"),
    caseId: "1"
  },
  {
    id: "2",
    action: "uploaded_document",
    description: "Uploaded Police Report 001.pdf",
    userName: "Sarah Wilson",
    timestamp: new Date("2024-01-26T14:20:00"),
    caseId: "1",
    documentId: "1"
  },
  {
    id: "3",
    action: "viewed_document",
    description: "Reviewed Contract Amendment v3.pdf",
    userName: "Michael Brown",
    timestamp: new Date("2024-01-26T13:45:00"),
    caseId: "2",
    documentId: "4"
  },
  {
    id: "4",
    action: "created_case",
    description: "Created new case Thompson Family Trust",
    userName: "John Doe",
    timestamp: new Date("2024-01-26T10:30:00"),
    caseId: "4"
  }
];

export const mockDashboardMetrics: DashboardMetrics = {
  activeCases: 4,
  documentsProcessed: 285,
  aiInsightsGenerated: 26
};

export const mockCaseLaw: CaseLaw[] = [
  {
    id: "1",
    title: "Miranda v. Arizona",
    citation: "384 U.S. 436 (1966)",
    summary: "Established the requirement for police to inform suspects of their rights before interrogation",
    relevance: "Relevant to interrogation procedures in current case",
    caseId: "1",
    addedAt: new Date("2024-01-20")
  }
];

export const mockNewsUpdates: NewsUpdate[] = [
  {
    id: "1",
    title: "Local Court Announces New Scheduling Procedures",
    source: "Legal News Daily",
    summary: "Changes to case scheduling may affect upcoming trial dates",
    url: "https://example.com/news/court-procedures",
    publishedAt: new Date("2024-01-25"),
    caseId: "1",
    relevanceScore: 85
  }
];