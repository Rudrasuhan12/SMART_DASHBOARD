import { useQuery } from "@tanstack/react-query";
import { KPICard } from "@/components/kpi-card";
import { PerformanceTable } from "@/components/performance-table";
import { FilterBar } from "@/components/filter-bar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users, TrendingUp, Award, FileCheck, Activity } from "lucide-react";
import type { DashboardSummary, DistrictPerformance } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  const { data: summary, isLoading: summaryLoading } = useQuery<DashboardSummary>({
    queryKey: ["/api/dashboard/summary"],
  });

  const { data: leaderboard, isLoading: leaderboardLoading } = useQuery<DistrictPerformance[]>({
    queryKey: ["/api/dashboard/leaderboard"],
  });

  const { data: recentActivity } = useQuery({
    queryKey: ["/api/dashboard/activity"],
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-foreground" data-testid="text-dashboard-title">
          Dashboard Home
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Overview of police district performance and good work recognition
        </p>
      </div>

      {/* Filters */}
      <FilterBar showDriveType={false} />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryLoading ? (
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
              title="Total Districts"
              value={summary?.totalDistricts || 0}
              icon={Users}
              description="Reporting this month"
              testId="kpi-districts"
            />
            <KPICard
              title="Active Drives"
              value={summary?.activeDrives || 0}
              icon={TrendingUp}
              description="Special operations"
              trend="up"
              trendValue="+2"
              testId="kpi-drives"
            />
            <KPICard
              title="Monthly Convictions"
              value={summary?.monthlyConvictions || 0}
              icon={FileCheck}
              trend="up"
              trendValue="+15%"
              testId="kpi-convictions"
            />
            <KPICard
              title="Top Performer"
              value={summary?.topPerformer || "N/A"}
              icon={Award}
              description="Leading district"
              testId="kpi-top-performer"
            />
          </>
        )}
      </div>

      {/* Performance Leaderboard */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold">
            District Performance Leaderboard
          </CardTitle>
          <CardDescription>
            Top performing districts based on overall score and key metrics
          </CardDescription>
        </CardHeader>
        <CardContent>
          {leaderboardLoading ? (
            <div className="space-y-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))}
            </div>
          ) : (
            <PerformanceTable data={leaderboard || []} limit={10} />
          )}
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Recent Activity
          </CardTitle>
          <CardDescription>
            Latest updates and achievements across districts
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!recentActivity || recentActivity.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No recent activity to display
            </div>
          ) : (
            <div className="space-y-3">
              {recentActivity.map((activity: any) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-3 p-3 rounded-md border border-border hover-elevate"
                  data-testid={`activity-${activity.id}`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm">
                        {activity.districtName}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        • {activity.driveType}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {activity.description}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {activity.timestamp}
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
