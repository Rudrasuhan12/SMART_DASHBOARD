import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Upload as UploadIcon, FileText, FileSpreadsheet, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function Upload() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [driveType, setDriveType] = useState<string>("");
  const { toast } = useToast();

  const uploadMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      return await apiRequest("POST", "/api/upload", formData);
    },
    onSuccess: () => {
      toast({
        title: "Upload Successful",
        description: "Data has been processed and added to the system.",
      });
      setSelectedFile(null);
      setDriveType("");
    },
    onError: (error: any) => {
      toast({
        title: "Upload Failed",
        description: error.message || "Failed to process the file. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleUpload = () => {
    if (!selectedFile || !driveType) {
      toast({
        title: "Missing Information",
        description: "Please select a file and drive type.",
        variant: "destructive",
      });
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("driveType", driveType);

    uploadMutation.mutate(formData);
  };

  const getFileIcon = (filename: string) => {
    if (filename.endsWith('.xlsx') || filename.endsWith('.xls')) {
      return <FileSpreadsheet className="h-8 w-8 text-green-600" />;
    }
    return <FileText className="h-8 w-8 text-blue-600" />;
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-foreground" data-testid="text-upload-title">
          Upload Data
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Import performance data from Excel, CSV, or PDF files
        </p>
      </div>

      {/* Upload Interface */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold">
            Multi-Format Data Upload
          </CardTitle>
          <CardDescription>
            Upload files containing district performance data for processing
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* File Upload Dropzone */}
          <div
            className={`border-2 border-dashed rounded-md p-8 text-center transition-colors ${
              selectedFile
                ? 'border-primary bg-primary/5'
                : 'border-border hover-elevate cursor-pointer'
            }`}
            onClick={() => !selectedFile && document.getElementById('file-input')?.click()}
            data-testid="dropzone-upload"
          >
            {selectedFile ? (
              <div className="space-y-3">
                <div className="flex items-center justify-center">
                  {getFileIcon(selectedFile.name)}
                </div>
                <div>
                  <p className="font-medium text-foreground">{selectedFile.name}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {(selectedFile.size / 1024).toFixed(2)} KB
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedFile(null);
                  }}
                  data-testid="button-remove-file"
                >
                  Remove File
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-center">
                  <UploadIcon className="h-12 w-12 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-medium text-foreground">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Excel (.xlsx), CSV, or PDF files
                  </p>
                </div>
                <Input
                  id="file-input"
                  type="file"
                  accept=".xlsx,.xls,.csv,.pdf"
                  onChange={handleFileChange}
                  className="hidden"
                  data-testid="input-file"
                />
              </div>
            )}
          </div>

          {/* Drive Type Selection */}
          <div className="space-y-2">
            <Label htmlFor="drive-type">Drive Type</Label>
            <Select value={driveType} onValueChange={setDriveType}>
              <SelectTrigger id="drive-type" data-testid="select-drive-type">
                <SelectValue placeholder="Select drive type for this data" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="nbw">NBW Execution Drive</SelectItem>
                <SelectItem value="firearms">Illegal Firearms Drive</SelectItem>
                <SelectItem value="narcotics">Narcotics Enforcement Drive</SelectItem>
                <SelectItem value="sand-mining">Sand Mining Drive</SelectItem>
                <SelectItem value="missing-persons">Missing Persons Drive</SelectItem>
                <SelectItem value="pending-cases">Pending Cases Drive</SelectItem>
                <SelectItem value="criminals">Anti-Social/Criminals Drive</SelectItem>
                <SelectItem value="convictions">Conviction Records</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Upload Button */}
          <Button
            onClick={handleUpload}
            disabled={!selectedFile || !driveType || uploadMutation.isPending}
            className="w-full"
            size="lg"
            data-testid="button-upload"
          >
            {uploadMutation.isPending ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <UploadIcon className="h-4 w-4 mr-2" />
                Process Data
              </>
            )}
          </Button>

          {/* Upload Status */}
          {uploadMutation.isSuccess && (
            <div className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-950 text-green-900 dark:text-green-100 rounded-md border border-green-200 dark:border-green-800">
              <CheckCircle2 className="h-4 w-4" />
              <p className="text-sm">File uploaded and processed successfully!</p>
            </div>
          )}

          {uploadMutation.isError && (
            <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-950 text-red-900 dark:text-red-100 rounded-md border border-red-200 dark:border-red-800">
              <AlertCircle className="h-4 w-4" />
              <p className="text-sm">Upload failed. Please try again.</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Instructions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">
            File Format Guidelines
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div>
            <h4 className="font-medium mb-1">Excel/CSV Format:</h4>
            <p className="text-muted-foreground">
              Ensure column headers match the expected format for the selected drive type. 
              Include district name, month, year, and all relevant metrics.
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-1">PDF Format:</h4>
            <p className="text-muted-foreground">
              Upload official reports in the standard CCTNS format. The system will automatically 
              extract and parse the data tables.
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-1">Data Validation:</h4>
            <p className="text-muted-foreground">
              All uploads are validated for data integrity. Invalid or duplicate entries will be 
              flagged for review.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
