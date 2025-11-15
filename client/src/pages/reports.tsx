import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FileText, Download, FileSpreadsheet, Loader2, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const reportTemplates = [
  {
    id: "monthly-summary",
    name: "Monthly Summary Report",
    description: "Complete overview of all activities for the selected month",
    icon: FileText,
  },
  {
    id: "district-comparison",
    name: "District Comparison Report",
    description: "Side-by-side performance analysis of selected districts",
    icon: FileSpreadsheet,
  },
  {
    id: "drive-analysis",
    name: "Drive-Specific Analysis",
    description: "Detailed breakdown of a specific drive type",
    icon: FileText,
  },
  {
    id: "conviction-report",
    name: "Conviction Summary",
    description: "Comprehensive conviction statistics and trends",
    icon: FileSpreadsheet,
  },
  {
    id: "good-work-recognition",
    name: "Good Work Recognition",
    description: "Highlight exceptional performance for awards",
    icon: Sparkles,
  },
];

export default function Reports() {
  const [selectedTemplate, setSelectedTemplate] = useState<string>("");
  const [dateRange, setDateRange] = useState<string>("current-month");
  const [format, setFormat] = useState<string>("pdf");
  const { toast } = useToast();

  const generateMutation = useMutation({
    mutationFn: async (data: { template: string; dateRange: string; format: string }) => {
      return await apiRequest("POST", "/api/reports/generate", data);
    },
    onSuccess: (data: any) => {
      toast({
        title: "Report Generated",
        description: "Your report is ready for download.",
      });
      
      // In a real implementation, this would download the file
      console.log("Report data:", data);
    },
    onError: () => {
      toast({
        title: "Generation Failed",
        description: "Failed to generate report. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleGenerate = () => {
    if (!selectedTemplate) {
      toast({
        title: "Select a Template",
        description: "Please choose a report template to generate.",
        variant: "destructive",
      });
      return;
    }

    generateMutation.mutate({
      template: selectedTemplate,
      dateRange,
      format,
    });
  };

  const selectedTemplateData = reportTemplates.find(t => t.id === selectedTemplate);

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-foreground" data-testid="text-reports-title">
          Report Generation
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Generate and export performance reports in PDF or Excel format
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Template Selection */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-semibold">
                Select Report Template
              </CardTitle>
              <CardDescription>
                Choose from pre-configured report formats
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {reportTemplates.map((template) => {
                const Icon = template.icon;
                return (
                  <div
                    key={template.id}
                    className={`p-4 border rounded-md cursor-pointer transition-all hover-elevate ${
                      selectedTemplate === template.id
                        ? 'border-primary bg-primary/5 ring-2 ring-primary'
                        : 'border-border'
                    }`}
                    onClick={() => setSelectedTemplate(template.id)}
                    data-testid={`template-${template.id}`}
                  >
                    <div className="flex items-start gap-3">
                      <Icon className={`h-5 w-5 mt-0.5 ${
                        selectedTemplate === template.id ? 'text-primary' : 'text-muted-foreground'
                      }`} />
                      <div className="flex-1">
                        <h4 className="font-medium text-foreground">
                          {template.name}
                        </h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          {template.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Auto-Generated Insights */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-semibold flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                AI-Generated Insights
              </CardTitle>
              <CardDescription>
                Natural language summaries of performance data
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-4 bg-muted/50 rounded-md border border-border">
                  <p className="text-sm">
                    <span className="font-semibold">Top Performer:</span> Ganjam district led in 
                    narcotics enforcement with 18 arrests and 45kg of contraband seized this month.
                  </p>
                </div>
                <div className="p-4 bg-muted/50 rounded-md border border-border">
                  <p className="text-sm">
                    <span className="font-semibold">Trend Alert:</span> NBW execution rates 
                    increased by 23% compared to last month across all districts.
                  </p>
                </div>
                <div className="p-4 bg-muted/50 rounded-md border border-border">
                  <p className="text-sm">
                    <span className="font-semibold">Recognition:</span> Khordha district achieved 
                    95% conviction rate in speedy trial cases, marking exceptional performance.
                  </p>
                </div>
                <Button variant="outline" className="w-full" data-testid="button-view-all-insights">
                  View All Insights
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Configuration Panel */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">
                Report Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Date Range */}
              <div className="space-y-2">
                <Label htmlFor="date-range">Date Range</Label>
                <Select value={dateRange} onValueChange={setDateRange}>
                  <SelectTrigger id="date-range" data-testid="select-date-range">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="current-month">Current Month</SelectItem>
                    <SelectItem value="last-month">Last Month</SelectItem>
                    <SelectItem value="last-3-months">Last 3 Months</SelectItem>
                    <SelectItem value="last-6-months">Last 6 Months</SelectItem>
                    <SelectItem value="current-year">Current Year</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Output Format */}
              <div className="space-y-2">
                <Label htmlFor="format">Output Format</Label>
                <Select value={format} onValueChange={setFormat}>
                  <SelectTrigger id="format" data-testid="select-format">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pdf">PDF Document</SelectItem>
                    <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                    <SelectItem value="both">Both (PDF + Excel)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Generate Button */}
              <Button
                onClick={handleGenerate}
                disabled={!selectedTemplate || generateMutation.isPending}
                className="w-full"
                size="lg"
                data-testid="button-generate-report"
              >
                {generateMutation.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4 mr-2" />
                    Generate Report
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Preview */}
          {selectedTemplateData && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">
                  Preview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-[8.5/11] bg-muted rounded-md border border-border flex items-center justify-center">
                  <div className="text-center text-muted-foreground p-4">
                    <FileText className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p className="text-sm font-medium">
                      {selectedTemplateData.name}
                    </p>
                    <p className="text-xs mt-1">
                      Report preview will appear here
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
