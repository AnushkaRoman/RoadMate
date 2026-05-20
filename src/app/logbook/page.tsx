'use client';
import {
  DollarSign,
  Fuel,
  MoreVertical,
  PlusCircle,
  Wrench,
  Filter,
  Search,
  Download,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';
import { PageHeader } from '@/components/common/page-header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import {
  type LogbookEntry,
} from '@/lib/data';
import { useState, useMemo, useEffect } from 'react';
import { AddLogEntryDialog } from './add-log-entry-dialog';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { getLogbookEntries, addLogbookEntry } from '@/lib/storage';

const categoryIcons: { [key: string]: React.ReactElement } = {
  Fuel: <Fuel className="h-4 w-4 text-muted-foreground" />,
  Service: <Wrench className="h-4 w-4 text-muted-foreground" />,
  Repair: <Wrench className="h-4 w-4 text-destructive" />,
  Other: <DollarSign className="h-4 w-4 text-muted-foreground" />,
};

export default function LogbookPage() {
  const { toast } = useToast();
  const [logbookEntries, setLogbookEntries] = useState<LogbookEntry[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  useEffect(() => {
    // Load logbook entries from localStorage
    setLogbookEntries(getLogbookEntries());
  }, []);

  const handleAddEntry = (newEntry: Omit<LogbookEntry, 'id'>) => {
    const entryToAdd: LogbookEntry = {
      ...newEntry,
      id: `l${Date.now()}`,
    };
    addLogbookEntry(entryToAdd);
    setLogbookEntries((prev) => [entryToAdd, ...prev]);
    toast({
      title: "Entry Added",
      description: "New logbook entry has been saved successfully.",
    });
  };

  const handleExport = () => {
    toast({
      title: "Export Started",
      description: "Downloading logbook as CSV...",
    });
  };

  // Filtered and searched entries
  const filteredEntries = useMemo(() => {
    return logbookEntries.filter((entry) => {
      const matchesSearch = entry.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || entry.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [logbookEntries, searchQuery, categoryFilter]);

  const totalCost = filteredEntries.reduce((acc, entry) => acc + entry.cost, 0);
  const odometerReadings = filteredEntries.map((e) => e.odometer);
  const totalDistance =
    filteredEntries.length > 1
      ? Math.max(...odometerReadings) - Math.min(...odometerReadings)
      : 0;
  const costPerKm = totalDistance > 0 ? totalCost / totalDistance : 0;

  // Calculate trends (mock comparison with last period)
  const lastMonthCost = totalCost * 0.9; // Mock: 10% increase
  const costTrend = ((totalCost - lastMonthCost) / lastMonthCost) * 100;

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <PageHeader
        title="Digital Logbook"
        description="Maintain a detailed expense and mileage log."
      >
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExport}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button onClick={() => setIsDialogOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Entry
          </Button>
        </div>
      </PageHeader>

      <AddLogEntryDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onAddEntry={handleAddEntry}
      />

      <div className="grid gap-6 md:grid-cols-3 mb-6">
        <Card className="md:col-span-3">
          <CardHeader>
            <CardTitle>Cost Analysis</CardTitle>
            <CardDescription>
              Summary of your expenses based on logbook entries.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-3">
            <div className="flex flex-col items-center justify-center rounded-lg border p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900">
              <p className="text-sm text-muted-foreground mb-1">Total Spent</p>
              <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                ₹{totalCost.toLocaleString('en-IN')}
              </p>
              {costTrend !== 0 && (
                <div className="flex items-center gap-1 mt-2">
                  {costTrend > 0 ? (
                    <TrendingUp className="h-4 w-4 text-red-500" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-green-500" />
                  )}
                  <span className={`text-xs ${costTrend > 0 ? 'text-red-500' : 'text-green-500'}`}>
                    {Math.abs(costTrend).toFixed(1)}% vs last month
                  </span>
                </div>
              )}
            </div>
            <div className="flex flex-col items-center justify-center rounded-lg border p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900">
              <p className="text-sm text-muted-foreground mb-1">Distance Covered</p>
              <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                {totalDistance.toLocaleString('en-IN')} km
              </p>
              <span className="text-xs text-muted-foreground mt-2">
                {filteredEntries.length} entries
              </span>
            </div>
            <div className="flex flex-col items-center justify-center rounded-lg border p-4 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900">
              <p className="text-sm text-muted-foreground mb-1">Cost per km</p>
              <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">₹{costPerKm.toFixed(2)}</p>
              <span className="text-xs text-muted-foreground mt-2">
                Average efficiency
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search expenses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full md:w-48">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Fuel">Fuel</SelectItem>
                <SelectItem value="Service">Service</SelectItem>
                <SelectItem value="Repair">Repair</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {(searchQuery || categoryFilter !== 'all') && (
            <div className="mt-4 flex items-center gap-2">
              <Badge variant="secondary">
                Showing {filteredEntries.length} of {logbookEntries.length} entries
              </Badge>
              {(searchQuery || categoryFilter !== 'all') && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setSearchQuery('');
                    setCategoryFilter('all');
                  }}
                >
                  Clear filters
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Expense History</CardTitle>
          <CardDescription>
            {filteredEntries.length === 0 ? 'No entries found matching your filters' : 'All your recorded expenses'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Table for larger screens */}
          <div className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead className="text-right">Odometer</TableHead>
                  <TableHead className="text-right">Cost</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEntries.map((entry) => (
                  <TableRow key={entry.id}>
                    <TableCell>{entry.date}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {categoryIcons[entry.category]}
                        <span>{entry.category}</span>
                      </div>
                    </TableCell>
                    <TableCell>{entry.description}</TableCell>
                    <TableCell className="text-right">
                      {entry.odometer.toLocaleString('en-IN')} km
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      ₹{entry.cost.toLocaleString('en-IN')}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Cards for smaller screens */}
          <div className="grid gap-4 md:hidden">
            {filteredEntries.map((entry) => (
              <Card key={entry.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">
                      {entry.description}
                    </CardTitle>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      {categoryIcons[entry.category]}
                      <span>{entry.category}</span>
                    </div>
                  </div>
                  <CardDescription>{entry.date}</CardDescription>
                </CardHeader>
                <CardContent className="flex justify-between text-sm">
                  <div>
                    <p className="text-muted-foreground">Cost</p>
                    <p className="font-medium text-lg">
                      ₹{entry.cost.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-muted-foreground">Odometer</p>
                    <p className="font-medium">{entry.odometer.toLocaleString('en-IN')} km</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
