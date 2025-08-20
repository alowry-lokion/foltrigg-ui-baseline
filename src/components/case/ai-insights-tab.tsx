import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AIInsight } from "@/lib/types";
import { formatDate } from "@/lib/utils/formatting";

interface AIInsightsTabProps {
  insights: AIInsight[];
}

export function AIInsightsTab({ insights }: AIInsightsTabProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">AI Insights</h2>
      {insights.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-slate-500">
            No AI insights generated for this case yet.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {insights.map((insight) => (
            <Card key={insight.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{insight.title}</CardTitle>
                    <CardDescription>
                      {insight.category} • {formatDate(insight.timestamp, "MMM dd, yyyy 'at' h:mm a")}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700">{insight.excerpt}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}