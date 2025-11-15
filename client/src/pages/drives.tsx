import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FilterBar } from "@/components/filter-bar";
import { KPICard } from "@/components/kpi-card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { FileText, Users, Package, TrendingUp, Pill, Car, UserX, Scale } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import type { DriveStatistics } from "@shared/schema";

const driveTypes = [
  { id: "nbw", label: "NBW Execution", icon: FileText },
  { id: "firearms", label: "Illegal Firearms", icon: Package },
  { id: "narcotics", label: "Narcotics", icon: Pill },
  { id: "sand-mining", label: "Sand Mining", icon: Car },
  { id: "missing-persons", label: "Missing Persons", icon: UserX },
  { id: "criminals", label: "Anti-Socials", icon: Users },
  { id: "pending-cases", label: "Pending Cases", icon: Scale },
];

export default function Drives() {
  const [selectedDrive, setSelectedDrive] = useState("nbw");

  const { data: driveStats, isLoading } = useQuery<DriveStatistics>({
    queryKey: ["/api/drives", selectedDrive],
    queryFn: async () => {
      const response = await fetch(`/api/drives/${selectedDrive}`);
      if (!response.ok) throw new Error('Failed to fetch drive statistics');
      return response.json();
    },
  });

  const selectedDriveInfo = driveTypes.find(d => d.id === selectedDrive);
  const Icon = selectedDriveInfo?.icon || TrendingUp;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-foreground" data-testid="text-drives-title">
          Drive Analytics
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Track special drives performance across all districts
        </p>
      </div>

      {/* Filters */}
      <FilterBar showDriveType={false} />

      {/* Drive Type Tabs */}
      <Tabs value={selectedDrive} onValueChange={setSelectedDrive}>
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-7 gap-1">
          {driveTypes.map((drive) => {
            const DriveIcon = drive.icon;
            return (
              <TabsTrigger
                key={drive.id}
                value={drive.id}
                className="flex items-center gap-2"
                data-testid={`tab-${drive.id}`}
              >
                <DriveIcon className="h-4 w-4" />
                <span className="hidden lg:inline">{drive.label}</span>
              </TabsTrigger>
            );
          })}
        </TabsList>

        {driveTypes.map((drive) => (
          <TabsContent key={drive.id} value={drive.id} className="space-y-6">
            {/* Drive Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {isLoading ? (
                <>
                  {[1, 2, 3, 4].map((i) => (
                    <Card key={i}>
                      <CardHeader>
                        <Skeleton className="h-4 w-32" />
                      </CardHeader>
                      <CardContent>
                        <Skeleton className="h-10 w-24" />
                      </CardContent>
                    </Card>
                  ))}
                </>
              ) : (
                <>
                  <KPICard
                    title="Total Cases"
                    value={driveStats?.totalCases || 0}
                    icon={FileText}
                    trend="up"
                    trendValue="+12%"
                    testId={`kpi-cases-${drive.id}`}
                  />
                  <KPICard
                    title="Total Arrests"
                    value={driveStats?.totalArrests || 0}
                    icon={Users}
                    trend="up"
                    trendValue="+8%"
                    testId={`kpi-arrests-${drive.id}`}
                  />
                  <KPICard
                    title="Total Seizures"
                    value={driveStats?.totalSeizures || 0}
                    icon={Package}
                    trend="stable"
                    testId={`kpi-seizures-${drive.id}`}
                  />
                  <KPICard
                    title="Top District"
                    value={driveStats?.topDistrict || "N/A"}
                    icon={TrendingUp}
                    description="Leading performance"
                    testId={`kpi-top-${drive.id}`}
                  />
                </>
              )}
            </div>

            {/* District-wise Performance Table */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-semibold flex items-center gap-2">
                  <Icon className="h-5 w-5" />
                  {drive.label} - District Performance
                </CardTitle>
                <CardDescription>
                  Detailed metrics for {drive.label.toLowerCase()} drive across all districts
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="space-y-2">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Skeleton key={i} className="h-12 w-full" />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>District</TableHead>
                          <TableHead className="text-right font-mono">Cases</TableHead>
                          <TableHead className="text-right font-mono">Arrests</TableHead>
                          <TableHead className="text-right font-mono">Seizures</TableHead>
                          <TableHead className="text-right font-mono">Success Rate</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                            No data available for this drive type
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Trend Analysis Chart Placeholder */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-semibold">
                  Monthly Trend Analysis
                </CardTitle>
                <CardDescription>
                  Performance progression over time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <TrendingUp className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Monthly trend chart will be displayed here</p>
                    <p className="text-sm mt-2">
                      Line chart showing cases, arrests, and success rate over time
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
