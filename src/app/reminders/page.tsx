'use client';

import { AlertCircle, ClipboardList, Wrench, Check, Clock, PlusCircle } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { getReminders, deleteReminder, updateReminder } from "@/lib/storage";
import type { Reminder } from "@/lib/data";

const reminderIcons = {
  Insurance: ClipboardList,
  PUC: AlertCircle,
  Service: Wrench,
};

export default function RemindersPage() {
  const { toast } = useToast();
  const [reminders, setReminders] = useState<Reminder[]>([]);

  useEffect(() => {
    // Load reminders from localStorage
    setReminders(getReminders());
  }, []);

  const handleComplete = (id: string) => {
    deleteReminder(id);
    setReminders(prev => prev.filter(r => r.id !== id));
    toast({
      title: "Reminder Completed",
      description: "The reminder has been marked as complete.",
    });
  };

  const handleSnooze = (id: string) => {
    // Add 7 days to due date
    const reminder = reminders.find(r => r.id === id);
    if (reminder) {
      const currentDate = new Date(reminder.dueDate);
      currentDate.setDate(currentDate.getDate() + 7);
      const newDueDate = currentDate.toISOString().split('T')[0];
      
      updateReminder(id, { 
        dueDate: newDueDate,
        isOverdue: false 
      });
      
      setReminders(prev => prev.map(r => 
        r.id === id ? { ...r, dueDate: newDueDate, isOverdue: false } : r
      ));
      
      toast({
        title: "Reminder Snoozed",
        description: `Rescheduled to ${newDueDate}`,
      });
    }
  };

  const overdueCount = reminders.filter(r => r.isOverdue).length;
  const upcomingCount = reminders.filter(r => !r.isOverdue).length;

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <PageHeader
        title="Smart Reminders"
        description="Never miss a due date for your vehicles."
      >
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Reminder
        </Button>
      </PageHeader>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-200 dark:border-blue-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              Total Reminders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-blue-600 dark:text-blue-400">{reminders.length}</div>
            <p className="text-sm text-muted-foreground mt-1">Active alerts</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950 dark:to-red-900 border-red-200 dark:border-red-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
              Overdue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-red-600 dark:text-red-400">{overdueCount}</div>
            <p className="text-sm text-muted-foreground mt-1">Requires action</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 border-green-200 dark:border-green-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Clock className="h-5 w-5 text-green-600 dark:text-green-400" />
              Upcoming
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-green-600 dark:text-green-400">{upcomingCount}</div>
            <p className="text-sm text-muted-foreground mt-1">Coming soon</p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        {reminders.map((reminder) => {
          const Icon = reminderIcons[reminder.type];
          return (
            <Card
              key={reminder.id}
              className={cn(
                "transition-all hover:shadow-md",
                reminder.isOverdue && "border-destructive/50 bg-destructive/5"
              )}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "p-2 rounded-lg",
                    reminder.isOverdue ? "bg-red-100 dark:bg-red-900/30" : "bg-primary/10"
                  )}>
                    <Icon className={cn(
                      "h-5 w-5",
                      reminder.isOverdue ? "text-red-600 dark:text-red-400" : "text-primary"
                    )} />
                  </div>
                  <div>
                    <CardTitle className="text-base font-medium">
                      {reminder.title}
                    </CardTitle>
                    <CardDescription className="mt-1">
                      {reminder.type} for {reminder.vehicleName}
                    </CardDescription>
                  </div>
                </div>
                <Badge variant={reminder.isOverdue ? "destructive" : "secondary"} className="ml-auto">
                  {reminder.isOverdue ? "Overdue" : "Upcoming"}
                </Badge>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>Due: {reminder.dueDate}</span>
                  </div>
                  {reminder.isOverdue && (
                    <span className="text-destructive font-medium">Action required!</span>
                  )}
                </div>
              </CardContent>
              <CardFooter className="flex gap-2">
                <Button
                  variant="default"
                  size="sm"
                  onClick={() => handleComplete(reminder.id)}
                  className="flex-1"
                >
                  <Check className="mr-2 h-4 w-4" />
                  Mark Complete
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleSnooze(reminder.id)}
                  className="flex-1"
                >
                  <Clock className="mr-2 h-4 w-4" />
                  Snooze
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      {reminders.length === 0 && (
        <Card className="p-12 text-center">
          <div className="flex flex-col items-center gap-4">
            <div className="p-4 bg-muted rounded-full">
              <Check className="h-12 w-12 text-muted-foreground" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">All caught up!</h3>
              <p className="text-muted-foreground mt-1">You have no active reminders at the moment.</p>
            </div>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add New Reminder
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
