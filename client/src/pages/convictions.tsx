import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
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
import { Scale, FileCheck, TrendingUp, Award } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Convictions() {
  const { data: convictionStats, isLoading } = useQuery({
    queryKey: ["/api/convictions/summary"],
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-foreground" data-testid="text-convictions-title">
          Conviction Records
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Track conviction rates and trial outcomes across different case types
        </p>
      </div>

      {/* Filters */}
      <FilterBar showDriveType={false} />

      {/* Summary Cards */}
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
              title="Total Convictions"
              value={convictionStats?.totalConvictions || 0}
              icon={FileCheck}
              trend="up"
              trendValue="+15%"
              testId="kpi-total-convictions"
            />
            <KPICard
              title="Conviction Rate"
              value={`${(convictionStats?.convictionRate || 0).toFixed(1)}%`}
              icon={TrendingUp}
              trend="up"
              trendValue="+3.2%"
              testId="kpi-conviction-rate"
            />
            <KPICard
              title="Speedy Trials"
              value={convictionStats?.speedyTrials || 0}
              icon={Award}
              description="Fast-tracked cases"
              testId="kpi-speedy-trials"
            />
            <KPICard
              title="IPC/BNS Rate"
              value={`${(convictionStats?.ipcRate || 0).toFixed(1)}%`}
              icon={Scale}
              testId="kpi-ipc-rate"
            />
          </>
        )}
      </div>

      {/* IPC/BNS Cases */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold">
            IPC/BNS Case Convictions
          </CardTitle>
          <CardDescription>
            Indian Penal Code and Bharatiya Nyaya Sanhita case outcomes by district
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))}
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>District</TableHead>
                    <TableHead className="text-right font-mono">Trials Completed</TableHead>
                    <TableHead className="text-right font-mono">Convictions</TableHead>
                    <TableHead className="text-right font-mono">Acquitted</TableHead>
                    <TableHead className="text-right font-mono">Rate</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                      No conviction data available
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Other Case Types in Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* SLL Cases */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">SLL Case Convictions</CardTitle>
            <CardDescription>Special and Local Laws</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>District</TableHead>
                    <TableHead className="text-right font-mono">Convictions</TableHead>
                    <TableHead className="text-right font-mono">Rate</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell colSpan={3} className="text-center text-muted-foreground py-6">
                      No data available
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Non-MV Cases */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Non-MV Convictions</CardTitle>
            <CardDescription>Non-Motor Vehicle cases</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>District</TableHead>
                    <TableHead className="text-right font-mono">Convictions</TableHead>
                    <TableHead className="text-right font-mono">Rate</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell colSpan={3} className="text-center text-muted-foreground py-6">
                      No data available
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Drunken Driving */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Drunken Driving Cases</CardTitle>
            <CardDescription>Motor Vehicle violations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>District</TableHead>
                    <TableHead className="text-right font-mono">Convictions</TableHead>
                    <TableHead className="text-right font-mono">Rate</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell colSpan={3} className="text-center text-muted-foreground py-6">
                      No data available
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Speedy Trials */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Speedy Trial Convictions</CardTitle>
            <CardDescription>Fast-tracked case outcomes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>District</TableHead>
                    <TableHead>Case Reference</TableHead>
                    <TableHead className="font-mono">Judgment Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell colSpan={3} className="text-center text-muted-foreground py-6">
                      No speedy trial data available
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
