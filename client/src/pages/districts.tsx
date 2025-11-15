import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PerformanceTable } from "@/components/performance-table";
import { FilterBar } from "@/components/filter-bar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, TrendingUp, Award, AlertCircle } from "lucide-react";
import type { DistrictPerformance } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";

export default function Districts() {
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);

  const { data: districts, isLoading } = useQuery<DistrictPerformance[]>({
    queryKey: ["/api/districts"],
  });

  const selectedDistrictData = districts?.find(d => d.districtId === selectedDistrict);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-foreground" data-testid="text-districts-title">
          District Performance
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Compare and analyze district-wise police performance metrics
        </p>
      </div>

      {/* Filters */}
      <FilterBar showDriveType={false} />

      {/* District Comparison Cards */}
      <div>
        <h2 className="text-lg font-semibold mb-4">District Comparison</h2>
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-6 w-32" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-20 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {districts?.slice(0, 6).map((district) => (
              <Card
                key={district.districtId}
                className={`hover-elevate cursor-pointer transition-all ${
                  selectedDistrict === district.districtId ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setSelectedDistrict(district.districtId)}
                data-testid={`card-district-${district.districtId}`}
              >
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    <CardTitle className="text-lg font-medium">
                      {district.districtName}
                    </CardTitle>
                  </div>
                  {district.rank <= 3 && (
                    <Award className={`h-5 w-5 ${
                      district.rank === 1 ? 'text-yellow-500' : 
                      district.rank === 2 ? 'text-gray-400' : 
                      'text-orange-600'
                    }`} />
                  )}
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <div className="text-3xl font-bold font-mono">
                        {district.totalScore.toFixed(1)}
                      </div>
                      <p className="text-xs text-muted-foreground">Overall Score</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3 pt-3 border-t">
                      <div>
                        <div className="text-sm font-mono font-semibold">
                          {district.nbwExecutionRate.toFixed(1)}%
                        </div>
                        <p className="text-xs text-muted-foreground">NBW Rate</p>
                      </div>
                      <div>
                        <div className="text-sm font-mono font-semibold">
                          {district.convictionRate.toFixed(1)}%
                        </div>
                        <p className="text-xs text-muted-foreground">Conviction</p>
                      </div>
                      <div>
                        <div className="text-sm font-mono font-semibold">
                          {district.narcoticsCases}
                        </div>
                        <p className="text-xs text-muted-foreground">Narcotics</p>
                      </div>
                      <div>
                        <div className="text-sm font-mono font-semibold">
                          #{district.rank}
                        </div>
                        <p className="text-xs text-muted-foreground">Rank</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between pt-3 border-t">
                      <Badge variant={
                        district.trend === 'up' ? 'default' : 
                        district.trend === 'down' ? 'destructive' : 
                        'secondary'
                      } className="text-xs">
                        {district.trend === 'up' && <TrendingUp className="h-3 w-3 mr-1" />}
                        {district.trend === 'down' && <AlertCircle className="h-3 w-3 mr-1" />}
                        {district.trend.toUpperCase()}
                      </Badge>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedDistrict(district.districtId);
                        }}
                        data-testid={`button-view-${district.districtId}`}
                      >
                        View Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Detailed Performance Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold">
            Complete District Rankings
          </CardTitle>
          <CardDescription>
            Comprehensive performance metrics for all reporting districts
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
            <PerformanceTable data={districts || []} />
          )}
        </CardContent>
      </Card>

      {/* Selected District Details - would contain charts in full implementation */}
      {selectedDistrictData && (
        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-semibold">
              {selectedDistrictData.districtName} - Detailed Analytics
            </CardTitle>
            <CardDescription>
              Comprehensive performance breakdown and historical trends
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12 text-muted-foreground">
              <TrendingUp className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Detailed charts and analytics will be displayed here</p>
              <p className="text-sm mt-2">
                Including monthly trends, drive comparisons, and category breakdowns
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
