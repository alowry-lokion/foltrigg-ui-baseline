import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { CaseLaw } from "@/lib/types";

interface CaseLawTabProps {
  caseLaw: CaseLaw[];
}

export function CaseLawTab({ caseLaw }: CaseLawTabProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Case Law</h2>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Case Law
        </Button>
      </div>
      
      {caseLaw.length === 0 ? (
        <Card className="border-amber-200 bg-amber-50">
          <CardContent className="py-6">
            <div className="text-center">
              <p className="text-amber-800 mb-4">No case law found, add a case law.</p>
              <Button className="bg-amber-500 hover:bg-amber-600 text-slate-900">
                Add Case Law
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {caseLaw.map((law) => (
            <Card key={law.id}>
              <CardHeader>
                <CardTitle>{law.title}</CardTitle>
                <CardDescription>{law.citation}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 mb-2">{law.summary}</p>
                <p className="text-sm text-slate-600">
                  <span className="font-medium">Relevance:</span> {law.relevance}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}