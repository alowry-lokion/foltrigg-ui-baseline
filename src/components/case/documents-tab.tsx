import { DataTable, Column } from "@/components/common/data-table";
import { SearchInput } from "@/components/common/search-input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Upload, MessageSquare } from "lucide-react";
import { Document } from "@/lib/types";
import { getDocumentStatusColor } from "@/lib/utils/status";

interface DocumentsTabProps {
  documents: Document[];
}

export function DocumentsTab({ documents }: DocumentsTabProps) {
  const documentColumns: Column<Document>[] = [
    {
      key: "fileName",
      header: "File Name",
      render: (value, row) => (
        <div>
          <div className="font-medium">{value as string}</div>
          <div className="text-sm text-slate-500">{row.fileType}</div>
        </div>
      )
    },
    {
      key: "type",
      header: "Type",
      className: "w-32"
    },
    {
      key: "batchName",
      header: "Batch Name",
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

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Case Documentation</h2>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Upload className="h-4 w-4 mr-2" />
            Add Document
          </Button>
          <Button variant="outline">
            <MessageSquare className="h-4 w-4 mr-2" />
            Chat
          </Button>
        </div>
      </div>
      
      <SearchInput placeholder="Search documents..." className="max-w-md" />
      
      <DataTable
        data={documents}
        columns={documentColumns}
        actions={[
          {
            label: "Download",
            onClick: (doc) => console.log("Download:", doc.id)
          },
          {
            label: "View",
            onClick: (doc) => console.log("View:", doc.id)
          },
          {
            label: "Delete",
            onClick: (doc) => console.log("Delete:", doc.id),
            variant: "destructive"
          }
        ]}
      />
    </div>
  );
}