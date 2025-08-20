import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { NewsUpdate } from "@/lib/types";
import { formatDate } from "@/lib/utils/formatting";

interface NewsUpdatesTabProps {
  newsUpdates: NewsUpdate[];
}

export function NewsUpdatesTab({ newsUpdates }: NewsUpdatesTabProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">News Updates</h2>
      
      {newsUpdates.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-slate-500">
            No news updates available for this case.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {newsUpdates.map((news) => (
            <Card key={news.id}>
              <CardHeader>
                <CardTitle className="text-lg">{news.title}</CardTitle>
                <CardDescription>
                  {news.source} • {formatDate(news.publishedAt)} • 
                  Relevance: {news.relevanceScore}%
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700">{news.summary}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}