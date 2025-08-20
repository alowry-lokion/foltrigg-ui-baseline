"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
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
import { Filter, Plus } from "lucide-react";
import { mockCases } from "@/lib/data/mock-data";
import { Case } from "@/lib/types";
import { getCaseStatusColor } from "@/lib/utils/status";

export default function CaseManagementPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const router = useRouter();


  const filterCases = (cases: Case[], tab: string) => {
    let filtered = cases;
    
    if (tab !== "all") {
      filtered = cases.filter(case_ => 
        case_.status.toLowerCase() === tab.toLowerCase()
      );
    }

    if (searchQuery) {
      filtered = filtered.filter(case_ =>
        case_.caseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        case_.caseNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        case_.caseType.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  const columns: Column<Case>[] = [
    {
      key: "caseNumber",
      header: "Case Number",
      className: "w-32 font-mono"
    },
    {
      key: "caseName",
      header: "Case Name",
      render: (value, row) => (
        <div>
          <div className="font-medium">{value as string}</div>
          <div className="text-sm text-slate-500">{row.caseType}</div>
        </div>
      )
    },
    {
      key: "status",
      header: "Status",
      render: (value) => (
        <Badge className={getCaseStatusColor(value as Case["status"])}>
          {value as string}
        </Badge>
      ),
      className: "w-28"
    }
  ];

  const actions = [
    {
      label: "View Case",
      onClick: (case_: Case) => {
        router.push(`/case-management/${case_.id}/overview`);
      }
    },
    {
      label: "Edit Case",
      onClick: (case_: Case) => {
        console.log("Edit case:", case_.id);
      }
    },
    {
      label: "Delete Case",
      onClick: (case_: Case) => {
        console.log("Delete case:", case_.id);
      },
      variant: "destructive" as const
    }
  ];

  const handleRowClick = (case_: Case) => {
    router.push(`/case-management/${case_.id}/overview`);
  };

  const filteredCases = filterCases(mockCases, activeTab);

  return (
    <div>
      <ContextBar
        breadcrumbs={[{ label: "Case Management" }]}
        actions={
          <Button className="bg-amber-500 hover:bg-amber-600 text-slate-900">
            <Plus className="h-4 w-4 mr-2" />
            Create New Case
          </Button>
        }
      />

      <div className="p-6 space-y-6">
        {/* Status Filter Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full max-w-md grid-cols-5">
            <TabsTrigger value="all">All Cases</TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="urgent">Urgent</TabsTrigger>
            <TabsTrigger value="closed">Closed</TabsTrigger>
          </TabsList>

          {/* Search and Filter */}
          <div className="flex items-center justify-between">
            <SearchInput
              placeholder="Search cases..."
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
                <DropdownMenuItem>Sort by Status</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <TabsContent value={activeTab} className="mt-6">
            <DataTable
              data={filteredCases}
              columns={columns}
              actions={actions}
              onRowClick={handleRowClick}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}