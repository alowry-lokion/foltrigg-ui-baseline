"use client";

import { useParams, useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { ContextBar } from "@/components/layout/context-bar";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload } from "lucide-react";
import { 
  mockCases, 
  mockDocuments, 
  mockContacts, 
  mockAIInsights, 
  mockCaseLaw, 
  mockNewsUpdates 
} from "@/lib/data/mock-data";
import { TabContentSkeleton } from "@/components/common/loading-skeleton";

// Dynamic imports for tab components
const OverviewTab = dynamic(() => import("@/components/case/overview-tab").then(mod => ({ default: mod.OverviewTab })), {
  loading: () => <TabContentSkeleton />
});

const DocumentsTab = dynamic(() => import("@/components/case/documents-tab").then(mod => ({ default: mod.DocumentsTab })), {
  loading: () => <TabContentSkeleton />
});

const ContactsTab = dynamic(() => import("@/components/case/contacts-tab").then(mod => ({ default: mod.ContactsTab })), {
  loading: () => <TabContentSkeleton />
});

const AIInsightsTab = dynamic(() => import("@/components/case/ai-insights-tab").then(mod => ({ default: mod.AIInsightsTab })), {
  loading: () => <TabContentSkeleton />
});

const AIChatTab = dynamic(() => import("@/components/case/ai-chat-tab").then(mod => ({ default: mod.AIChatTab })), {
  loading: () => <TabContentSkeleton />
});

const CaseLawTab = dynamic(() => import("@/components/case/case-law-tab").then(mod => ({ default: mod.CaseLawTab })), {
  loading: () => <TabContentSkeleton />
});

const AIIllustrationsTab = dynamic(() => import("@/components/case/ai-illustrations-tab").then(mod => ({ default: mod.AIIllustrationsTab })), {
  loading: () => <TabContentSkeleton />
});

const NewsUpdatesTab = dynamic(() => import("@/components/case/news-updates-tab").then(mod => ({ default: mod.NewsUpdatesTab })), {
  loading: () => <TabContentSkeleton />
});

export default function CaseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const caseId = params.caseId as string;
  const activeTab = params.tab as string;

  const case_ = mockCases.find(c => c.id === caseId);
  const caseDocuments = mockDocuments.filter(d => d.caseId === caseId);
  const caseContacts = mockContacts.filter(c => c.caseId === caseId);
  const caseInsights = mockAIInsights.filter(i => i.caseId === caseId);
  const caseLaw = mockCaseLaw.filter(l => l.caseId === caseId);
  const newsUpdates = mockNewsUpdates.filter(n => n.caseId === caseId);

  if (!case_) {
    return <div>Case not found</div>;
  }

  const handleTabChange = (newTab: string) => {
    router.push(`/case-management/${caseId}/${newTab}`);
  };


  return (
    <div>
      <ContextBar
        breadcrumbs={[
          { label: "Case Management", href: "/case-management" },
          { label: case_.caseName }
        ]}
        title={case_.caseName}
        subtitle={`${case_.caseNumber} • ${case_.parties.join(" vs ")}`}
        badges={[case_.status]}
        actions={
          <div className="flex space-x-2">
            <Button className="bg-amber-500 hover:bg-amber-600 text-slate-900">
              <Upload className="h-4 w-4 mr-2" />
              Add Document
            </Button>
            <Button variant="secondary" className="bg-slate-700 text-white hover:bg-slate-600 border border-slate-600">
              Edit Case
            </Button>
          </div>
        }
      />

      <div className="p-6">
        <Tabs value={activeTab} onValueChange={handleTabChange}>
          <TabsList className="grid w-full grid-cols-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
            <TabsTrigger value="contacts">Contacts</TabsTrigger>
            <TabsTrigger value="ai-insights">AI Insights</TabsTrigger>
            <TabsTrigger value="ai-chat">AI Chat</TabsTrigger>
            <TabsTrigger value="case-law">Case Law</TabsTrigger>
            <TabsTrigger value="ai-illustrations">AI Illustrations</TabsTrigger>
            <TabsTrigger value="news-updates">News Updates</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6">
            <OverviewTab 
              case_={case_} 
              caseId={caseId} 
              documents={mockDocuments} 
              onTabChange={handleTabChange} 
            />
          </TabsContent>

          <TabsContent value="documents" className="mt-6">
            <DocumentsTab documents={caseDocuments} />
          </TabsContent>

          <TabsContent value="contacts" className="mt-6">
            <ContactsTab contacts={caseContacts} />
          </TabsContent>

          <TabsContent value="ai-insights" className="mt-6">
            <AIInsightsTab insights={caseInsights} />
          </TabsContent>

          <TabsContent value="ai-chat" className="mt-6">
            <AIChatTab />
          </TabsContent>

          <TabsContent value="case-law" className="mt-6">
            <CaseLawTab caseLaw={caseLaw} />
          </TabsContent>

          <TabsContent value="ai-illustrations" className="mt-6">
            <AIIllustrationsTab />
          </TabsContent>

          <TabsContent value="news-updates" className="mt-6">
            <NewsUpdatesTab newsUpdates={newsUpdates} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}