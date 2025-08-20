import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Case } from "@/lib/types";
import { cn } from "@/lib/utils";
import { getCaseStatusColor } from "@/lib/utils/status";
import { formatDateTime } from "@/lib/utils/formatting";

interface CaseCardProps {
  case: Case;
  onClick?: () => void;
  className?: string;
}

export function CaseCard({ case: caseData, onClick, className }: CaseCardProps) {

  return (
    <Card 
      className={cn(
        "cursor-pointer hover:shadow-md transition-shadow border-t-4 border-t-amber-500 bg-white",
        className
      )}
      onClick={onClick}
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <Badge className={cn("mb-2", getCaseStatusColor(caseData.status))}>
              {caseData.status}
            </Badge>
            <h3 className="font-semibold text-slate-900">{caseData.caseName}</h3>
            <p className="text-sm text-slate-600">{caseData.caseNumber}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-2 text-sm text-slate-600">
          <div>
            <span className="font-medium">Created:</span>{" "}
            {caseData.createdAt ? formatDateTime(caseData.createdAt) : 'N/A'}
          </div>
          {caseData.trialDate && (
            <div>
              <span className="font-medium">Trial Date:</span>{" "}
              {formatDateTime(caseData.trialDate)}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}