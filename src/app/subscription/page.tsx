'use client';

import { Crown, Calendar, CreditCard, AlertCircle, CheckCircle2, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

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
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useSubscription, plans } from '@/contexts/subscription-context';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Progress } from '@/components/ui/progress';

export default function SubscriptionPage() {
  const { toast } = useToast();
  const router = useRouter();
  const {
    currentPlan,
    planDetails,
    isActive,
    expiryDate,
    cancelSubscription,
    isLoading,
  } = useSubscription();

  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);

  const handleCancelSubscription = async () => {
    setIsCancelling(true);
    try {
      await cancelSubscription();
      toast({
        title: 'Subscription Cancelled',
        description: 'Your subscription has been cancelled. You now have a free plan.',
      });
      setShowCancelDialog(false);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to cancel subscription. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsCancelling(false);
    }
  };

  const daysUntilExpiry = expiryDate
    ? Math.ceil((expiryDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
    : 0;

  const formattedExpiryDate = expiryDate
    ? new Intl.DateTimeFormat('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }).format(expiryDate)
    : null;

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <PageHeader
        title="Subscription Management"
        description="Manage your RoadMate subscription and billing"
      />

      {/* Current Plan Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Crown className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-2xl">{planDetails?.name || 'Free Plan'}</CardTitle>
                  <CardDescription>
                    {currentPlan === 'free' ? 'No active subscription' : 'Active subscription'}
                  </CardDescription>
                </div>
              </div>
              {isActive && (
                <Badge className="bg-green-500">
                  <CheckCircle2 className="mr-1 h-3 w-3" />
                  Active
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {currentPlan !== 'free' && planDetails && (
              <>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold">₹{planDetails.price}</span>
                  <span className="text-muted-foreground">/ {planDetails.period}</span>
                </div>

                {expiryDate && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">
                        {daysUntilExpiry} days remaining
                      </span>
                      <span className="text-sm font-medium">{formattedExpiryDate}</span>
                    </div>
                    <Progress
                      value={currentPlan === 'yearly' ? (daysUntilExpiry / 365) * 100 : (daysUntilExpiry / 30) * 100}
                      className="h-2"
                    />
                  </div>
                )}

                <div className="pt-4 border-t">
                  <h4 className="font-semibold mb-3">Plan Features</h4>
                  <ul className="space-y-2">
                    {planDetails.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}

            {currentPlan === 'free' && (
              <div className="text-center py-8">
                <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground mb-4">
                  You're currently on the free plan with limited features.
                </p>
                <Button onClick={() => router.push('/pricing')}>
                  <TrendingUp className="mr-2 h-4 w-4" />
                  Upgrade Now
                </Button>
              </div>
            )}
          </CardContent>
          {currentPlan !== 'free' && (
            <CardFooter className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => router.push('/pricing')}
                className="flex-1"
              >
                <TrendingUp className="mr-2 h-4 w-4" />
                Change Plan
              </Button>
              <Button
                variant="destructive"
                onClick={() => setShowCancelDialog(true)}
                disabled={isLoading}
                className="flex-1"
              >
                Cancel Subscription
              </Button>
            </CardFooter>
          )}
        </Card>

        {/* Quick Stats */}
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Billing Cycle</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">
                  {planDetails?.period === 'year' ? 'Yearly' : 'Monthly'}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Payment Method</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">•••• 4242</span>
              </div>
              <Button variant="link" size="sm" className="px-0 mt-2">
                Update payment method
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Auto-renewal</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  {currentPlan === 'free' ? 'N/A' : 'Enabled'}
                </span>
                {currentPlan !== 'free' && (
                  <Badge variant="secondary" className="text-xs">
                    On
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Billing History */}
      <Card>
        <CardHeader>
          <CardTitle>Billing History</CardTitle>
          <CardDescription>View your past transactions and invoices</CardDescription>
        </CardHeader>
        <CardContent>
          {currentPlan === 'free' ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>No billing history available</p>
            </div>
          ) : (
            <div className="space-y-3">
              {[
                { date: '2025-11-11', amount: planDetails?.price || 0, status: 'Paid' },
                { date: '2025-10-11', amount: planDetails?.price || 0, status: 'Paid' },
                { date: '2025-09-11', amount: planDetails?.price || 0, status: 'Paid' },
              ].map((transaction, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-secondary/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-full">
                      <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <p className="font-medium">{planDetails?.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(transaction.date).toLocaleDateString('en-IN', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">₹{transaction.amount}</p>
                    <Badge variant="secondary" className="text-xs">
                      {transaction.status}
                    </Badge>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Cancel Subscription Dialog */}
      <AlertDialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Cancel Subscription?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to cancel your {planDetails?.name} subscription? You'll lose access
              to all premium features and be downgraded to the free plan immediately.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isCancelling}>Keep Subscription</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleCancelSubscription}
              disabled={isCancelling}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isCancelling ? 'Cancelling...' : 'Yes, Cancel'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
