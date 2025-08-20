"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SearchInput } from "@/components/common/search-input";
import { MetricCard } from "@/components/common/metric-card";
import { CaseCard } from "@/components/common/case-card";
import { DataTable, Column } from "@/components/common/data-table";
import { 
  mockDashboardMetrics, 
  mockCases, 
  mockAIInsights, 
  mockActivities 
} from "@/lib/data/mock-data";
import { AIInsight, Activity } from "@/lib/types";
import { formatDate } from "@/lib/utils/formatting";

export default function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const filteredCases = mockCases.filter(case_ =>
    case_.caseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    case_.caseNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const insightColumns: Column<AIInsight>[] = [
    {
      key: "timestamp",
      header: "Time",
      render: (value) => formatDate(value as Date, "MMM dd, h:mm a"),
      className: "w-32"
    },
    {
      key: "title",
      header: "Insight",
      render: (value, row) => (
        <div>
          <div className="font-medium">{value as string}</div>
          <div className="text-sm text-slate-500">{row.excerpt}</div>
        </div>
      )
    },
    {
      key: "category",
      header: "Category",
      className: "w-32"
    }
  ];

  const activityColumns: Column<Activity>[] = [
    {
      key: "timestamp",
      header: "Time",
      render: (value) => formatDate(value as Date, "MMM dd, h:mm a"),
      className: "w-32"
    },
    {
      key: "description",
      header: "Activity",
      render: (value, row) => (
        <div>
          <div className="font-medium">{value as string}</div>
          <div className="text-sm text-slate-500">by {row.userName}</div>
        </div>
      )
    }
  ];

  const handleCaseClick = (caseId: string) => {
    router.push(`/case-management/${caseId}/overview`);
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-8">
        <div className="h-12 w-12 rounded bg-amber-500 flex items-center justify-center">
          <span className="text-xl font-bold text-slate-900">F</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Welcome to Foltrigg.ai</h1>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard 
          title="Active Cases" 
          value={mockDashboardMetrics.activeCases} 
        />
        <MetricCard 
          title="Documents Processed" 
          value={mockDashboardMetrics.documentsProcessed} 
        />
        <MetricCard 
          title="AI Insights Generated" 
          value={mockDashboardMetrics.aiInsightsGenerated} 
        />
      </div>

      {/* Recent Cases */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">Recent Cases</h2>
        </div>
        
        <SearchInput
          placeholder="Search cases..."
          value={searchQuery}
          onChange={setSearchQuery}
          className="max-w-md"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCases.slice(0, 6).map((case_) => (
            <CaseCard
              key={case_.id}
              case={case_}
              onClick={() => handleCaseClick(case_.id)}
            />
          ))}
        </div>
      </div>

      {/* Recent AI Insights */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900">Recent AI Insights</h2>
        <DataTable
          data={mockAIInsights.slice(0, 5)}
          columns={insightColumns}
          actions={[
            {
              label: "View Details",
              onClick: (insight) => {
                if (insight.caseId) {
                  router.push(`/case-management/${insight.caseId}/ai-insights`);
                }
              }
            },
            {
              label: "Delete",
              onClick: (insight) => {
                console.log("Delete insight:", insight.id);
              },
              variant: "destructive"
            }
          ]}
        />
      </div>

      {/* Recent Activity */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900">Recent Activity</h2>
        <DataTable
          data={mockActivities.slice(0, 5)}
          columns={activityColumns}
          actions={[
            {
              label: "View",
              onClick: (activity) => {
                if (activity.caseId) {
                  router.push(`/case-management/${activity.caseId}/overview`);
                }
              }
            }
          ]}
        />
      </div>
    </div>
  );
}