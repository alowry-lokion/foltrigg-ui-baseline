"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function AIIllustrationsTab() {
  const [illustrationPrompt, setIllustrationPrompt] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Text Message");

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">AI Illustrations</h2>
      
      <Card>
        <CardHeader>
          <CardTitle>Create Evidence Illustration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">
              Evidence Illustration Input
            </label>
            <Textarea
              placeholder="Describe the illustration you want to create..."
              value={illustrationPrompt}
              onChange={(e) => setIllustrationPrompt(e.target.value)}
              rows={3}
            />
          </div>
          
          <div>
            <label className="text-sm font-medium mb-2 block">Category</label>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Text Message">Text Message</SelectItem>
                <SelectItem value="Case Timeline">Case Timeline</SelectItem>
                <SelectItem value="Evidence Chain">Evidence Chain</SelectItem>
                <SelectItem value="Scene Recreation">Scene Recreation</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex space-x-2">
            <Button className="bg-amber-500 hover:bg-amber-600 text-slate-900">
              Create Image
            </Button>
            <Button variant="outline">
              Clear Image
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}