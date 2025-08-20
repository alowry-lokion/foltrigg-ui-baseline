import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Case, Document } from "@/lib/types";
import { getCaseStatusColor } from "@/lib/utils/status";
import { formatFullDate } from "@/lib/utils/formatting";

interface OverviewTabProps {
  case_: Case;
  caseId: string;
  documents: Document[];
  onTabChange: (tab: string) => void;
}

export function OverviewTab({ case_, caseId, documents, onTabChange }: OverviewTabProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Case Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <span className="font-medium">Status:</span>
            <Badge className={`ml-2 ${getCaseStatusColor(case_.status)}`}>
              {case_.status}
            </Badge>
          </div>
          <div>
            <span className="font-medium">Case Type:</span>
            <span className="ml-2">{case_.caseType}</span>
          </div>
          <div>
            <span className="font-medium">Created:</span>
            <span className="ml-2">{case_.createdAt ? formatFullDate(case_.createdAt) : 'N/A'}</span>
          </div>
          {case_.trialDate && (
            <div>
              <span className="font-medium">Trial Date:</span>
              <span className="ml-2">{formatFullDate(case_.trialDate)}</span>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Case Description</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-slate-700">{case_.description}</p>
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Document Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {["Inmate Calls", "Witness Statements", "Affidavit", "Case Law", "Evidence", "Other"].map((category) => {
              const count = documents.filter(d => d.caseId === caseId && d.type === category).length;
              return (
                <div key={category} className="text-center">
                  <div className="text-2xl font-bold text-slate-900">{count}</div>
                  <div className="text-sm text-slate-600">{category}</div>
                </div>
              );
            })}
          </div>
          <Button className="mt-4" onClick={() => onTabChange("documents")}>
            View All Documents
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}