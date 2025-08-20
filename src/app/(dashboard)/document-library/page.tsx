"use client";

import { useState } from "react";
import { ContextBar } from "@/components/layout/context-bar";
import { SearchInput } from "@/components/common/search-input";
import { DataTable, Column } from "@/components/common/data-table";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Filter } from "lucide-react";
import { mockDocuments } from "@/lib/data/mock-data";
import { Document } from "@/lib/types";
import { getDocumentStatusColor, getFileTypeColor } from "@/lib/utils/status";
import { formatDate } from "@/lib/utils/formatting";

export default function DocumentLibraryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const filterDocuments = (documents: Document[], tab: string) => {
    let filtered = documents;
    
    if (tab !== "all") {
      const tabMapping: Record<string, string> = {
        "witness": "Witness Statements",
        "inmate": "Inmate Calls",
        "affidavit": "Affidavit",
        "evidence": "Evidence",
        "other": "Other"
      };
      
      filtered = documents.filter(doc => 
        doc.type === tabMapping[tab] || (tab === "all")
      );
    }

    if (searchQuery) {
      filtered = filtered.filter(doc =>
        doc.fileName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.caseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.fileType.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };


  const columns: Column<Document>[] = [
    {
      key: "caseName",
      header: "Case",
      render: (value, row) => (
        <div>
          <div className="font-medium">{value as string}</div>
          <div className="text-sm text-slate-500 font-mono">{row.caseId}</div>
        </div>
      ),
      className: "w-48"
    },
    {
      key: "fileName",
      header: "File Name",
      render: (value, row) => (
        <div>
          <div className="font-medium">{value as string}</div>
          <div className="text-sm text-slate-500">{row.batchName || "—"}</div>
        </div>
      )
    },
    {
      key: "type",
      header: "Document Type",
      className: "w-36"
    },
    {
      key: "fileType",
      header: "File Type",
      render: (value) => (
        <Badge className={getFileTypeColor(value as string)}>
          {value as string}
        </Badge>
      ),
      className: "w-20"
    },
    {
      key: "createdAt",
      header: "Created At",
      render: (value) => formatDate(value as Date),
      className: "w-32"
    },
    {
      key: "status",
      header: "Status",
      render: (value) => (
        <Badge className={getDocumentStatusColor(value as Document["status"])}>
          {value as string}
        </Badge>
      ),
      className: "w-24"
    }
  ];

  const actions = [
    {
      label: "View",
      onClick: (document: Document) => {
        console.log("View document:", document.id);
      }
    },
    {
      label: "Download",
      onClick: (document: Document) => {
        console.log("Download document:", document.id);
      }
    },
    {
      label: "Delete",
      onClick: (document: Document) => {
        console.log("Delete document:", document.id);
      },
      variant: "destructive" as const
    }
  ];

  const filteredDocuments = filterDocuments(mockDocuments, activeTab);

  return (
    <div>
      <ContextBar
        breadcrumbs={[{ label: "Document Library" }]}
      />

      <div className="p-6 space-y-6">
        {/* Document Type Filter Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full max-w-3xl grid-cols-6">
            <TabsTrigger value="all">All Documents</TabsTrigger>
            <TabsTrigger value="witness">Witness Statement</TabsTrigger>
            <TabsTrigger value="inmate">Inmate Calls</TabsTrigger>
            <TabsTrigger value="affidavit">Affidavit</TabsTrigger>
            <TabsTrigger value="evidence">Evidence</TabsTrigger>
            <TabsTrigger value="other">Other</TabsTrigger>
          </TabsList>

          {/* Search and Filter */}
          <div className="flex items-center justify-between">
            <SearchInput
              placeholder="Search documents..."
              value={searchQuery}
              onChange={setSearchQuery}
              className="max-w-md"
            />
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Sort by Date</DropdownMenuItem>
                <DropdownMenuItem>Sort by Name</DropdownMenuItem>
                <DropdownMenuItem>Sort by Type</DropdownMenuItem>
                <DropdownMenuItem>Sort by Case</DropdownMenuItem>
                <DropdownMenuItem>Filter by Status</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <TabsContent value={activeTab} className="mt-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">
                  {filteredDocuments.length} documents found
                </h2>
              </div>
              
              <DataTable
                data={filteredDocuments}
                columns={columns}
                actions={actions}
                className="border rounded-lg"
              />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}