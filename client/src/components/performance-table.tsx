import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Minus, Medal } from "lucide-react";
import type { DistrictPerformance } from "@shared/schema";

interface PerformanceTableProps {
  data: DistrictPerformance[];
  showRank?: boolean;
  limit?: number;
}

export function PerformanceTable({ data, showRank = true, limit }: PerformanceTableProps) {
  const displayData = limit ? data.slice(0, limit) : data;

  const getRankBadge = (rank: number) => {
    if (rank === 1) {
      return (
        <Badge className="bg-yellow-500 text-white border-yellow-600">
          <Medal className="h-3 w-3 mr-1" />
          1st
        </Badge>
      );
    }
    if (rank === 2) {
      return (
        <Badge className="bg-gray-400 text-white border-gray-500">
          <Medal className="h-3 w-3 mr-1" />
          2nd
        </Badge>
      );
    }
    if (rank === 3) {
      return (
        <Badge className="bg-orange-600 text-white border-orange-700">
          <Medal className="h-3 w-3 mr-1" />
          3rd
        </Badge>
      );
    }
    return <Badge variant="secondary">{rank}</Badge>;
  };

  const TrendIcon = (trend: 'up' | 'down' | 'stable') => {
    if (trend === 'up') return <TrendingUp className="h-4 w-4 text-green-600" />;
    if (trend === 'down') return <TrendingDown className="h-4 w-4 text-red-600" />;
    return <Minus className="h-4 w-4 text-muted-foreground" />;
  };

  return (
    <div className="rounded-md border" data-testid="performance-table">
      <Table>
        <TableHeader>
          <TableRow>
            {showRank && <TableHead className="w-20">Rank</TableHead>}
            <TableHead>District</TableHead>
            <TableHead className="text-right font-mono">Total Score</TableHead>
            <TableHead className="text-right font-mono">NBW Rate</TableHead>
            <TableHead className="text-right font-mono">Conviction</TableHead>
            <TableHead className="text-right font-mono">Narcotics</TableHead>
            <TableHead className="w-20">Trend</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {displayData.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={showRank ? 7 : 6}
                className="text-center text-muted-foreground py-8"
              >
                No performance data available
              </TableCell>
            </TableRow>
          ) : (
            displayData.map((district) => (
              <TableRow
                key={district.districtId}
                className="hover-elevate"
                data-testid={`row-district-${district.districtId}`}
              >
                {showRank && (
                  <TableCell data-testid={`rank-${district.districtId}`}>
                    {getRankBadge(district.rank)}
                  </TableCell>
                )}
                <TableCell className="font-medium" data-testid={`name-${district.districtId}`}>
                  {district.districtName}
                </TableCell>
                <TableCell className="text-right font-mono font-bold" data-testid={`score-${district.districtId}`}>
                  {district.totalScore.toFixed(1)}
                </TableCell>
                <TableCell className="text-right font-mono" data-testid={`nbw-${district.districtId}`}>
                  {district.nbwExecutionRate.toFixed(1)}%
                </TableCell>
                <TableCell className="text-right font-mono" data-testid={`conviction-${district.districtId}`}>
                  {district.convictionRate.toFixed(1)}%
                </TableCell>
                <TableCell className="text-right font-mono" data-testid={`narcotics-${district.districtId}`}>
                  {district.narcoticsCases}
                </TableCell>
                <TableCell data-testid={`trend-${district.districtId}`}>
                  {TrendIcon(district.trend)}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
