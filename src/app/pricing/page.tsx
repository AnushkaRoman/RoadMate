'use client';

import { Check, Crown, Users, Zap, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useSubscription, plans as allPlans } from '@/contexts/subscription-context';

const paidPlans = [
  {
    id: 'individual' as const,
    name: 'Individual',
    price: 99,
    period: 'month' as const,
    description: 'Perfect for solo vehicle owners',
    icon: Crown,
    features: [
      '1 User Account',
      'Unlimited Vehicles',
      'Digital Logbook',
      'Smart Reminders',
      'AI Fuel/Charge Locator',
      'SOS Assistance',
      'Basic Support',
    ],
    color: 'blue',
    popular: false,
  },
  {
    id: 'family' as const,
    name: 'Family Plan',
    price: 149,
    period: 'month' as const,
    description: 'Best for families with multiple drivers',
    icon: Users,
    features: [
      '2 User Accounts',
      'Unlimited Vehicles',
      'Digital Logbook',
      'Smart Reminders',
      'AI Fuel/Charge Locator',
      'Priority SOS',
      'Shared Expense Tracking',
      'Priority Support',
    ],
    color: 'purple',
    popular: true,
    savings: 'Save ₹49/month',
  },
  {
    id: 'yearly' as const,
    name: 'Yearly Subscription',
    price: 999,
    period: 'year' as const,
    description: 'Maximum savings for committed users',
    icon: Zap,
    features: [
      '1 User Account',
      'Unlimited Vehicles',
      'All Premium Features',
      'Advanced Analytics',
      'Priority Support 24/7',
      'Exclusive Vendor Discounts',
      'Early Access to Features',
      'No Price Hikes for 1 Year',
    ],
    color: 'green',
    popular: false,
    savings: 'Save ₹189 (16% off)',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
    },
  },
};

export default function PricingPage() {
  const { toast } = useToast();
  const router = useRouter();
  const { currentPlan, upgradePlan, isLoading: subscriptionLoading } = useSubscription();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<typeof paidPlans[0] | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSelectPlan = (plan: typeof paidPlans[0]) => {
    setSelectedPlan(plan);
    setIsCheckoutOpen(true);
  };

  const handleCheckout = async () => {
    if (!selectedPlan) return;
    
    setIsProcessing(true);
    
    try {
      // Use the subscription context to upgrade
      await upgradePlan(selectedPlan.id);
      
      setIsCheckoutOpen(false);
      
      toast({
        title: "Subscription Activated! 🎉",
        description: `You're now on the ${selectedPlan?.name} plan. Welcome to premium!`,
      });
      
      // Redirect to dashboard
      setTimeout(() => {
        router.push('/dashboard');
      }, 1500);
    } catch (error) {
      toast({
        title: "Payment Failed",
        description: "There was an error processing your payment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <PageHeader
        title="Choose Your Plan"
        description="Unlock premium features and enjoy hassle-free vehicle management."
      />

      {/* Commission Info Banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <Card className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950 dark:to-orange-950 border-amber-200 dark:border-amber-800">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-amber-100 dark:bg-amber-900 rounded-full">
                <Sparkles className="h-6 w-6 text-amber-600 dark:text-amber-400" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-1">Vendor Partnership Program</h3>
                <p className="text-sm text-muted-foreground">
                  All service bookings made through RoadMate include a transparent 5% platform commission. 
                  This helps us maintain and improve our services while connecting you with verified vendors.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Pricing Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
      >
        {paidPlans.map((plan) => {
          const Icon = plan.icon;
          const isPopular = plan.popular;
          const isCurrentPlan = currentPlan === plan.id;
          
          return (
            <motion.div key={plan.id} variants={itemVariants} className="relative">
              {isPopular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 bg-gradient-to-r from-purple-500 to-pink-500">
                  Most Popular
                </Badge>
              )}
              <Card className={`h-full flex flex-col transition-all hover:shadow-xl ${
                isPopular ? 'border-2 border-purple-500 shadow-lg' : ''
              }`}>
                <CardHeader className="text-center pb-8">
                  <div className={`mx-auto mb-4 p-4 rounded-full w-fit bg-${plan.color}-100 dark:bg-${plan.color}-900/30`}>
                    <Icon className={`h-8 w-8 text-${plan.color}-600 dark:text-${plan.color}-400`} />
                  </div>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <CardDescription className="mt-2">{plan.description}</CardDescription>
                  
                  <div className="mt-6">
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-4xl font-bold">₹{plan.price}</span>
                      <span className="text-muted-foreground">/{plan.period}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">(inclusive of all taxes)</p>
                    {plan.savings && (
                      <Badge variant="secondary" className="mt-2">
                        {plan.savings}
                      </Badge>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="flex-1">
                  <ul className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter>
                  <Button
                    className="w-full"
                    size="lg"
                    variant={isPopular ? 'default' : 'outline'}
                    onClick={() => handleSelectPlan(plan)}
                    disabled={isCurrentPlan || subscriptionLoading}
                  >
                    {isCurrentPlan ? 'Current Plan' : 'Get Started'}
                    {!isCurrentPlan && <ArrowRight className="ml-2 h-4 w-4" />}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Features Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>All Plans Include</CardTitle>
          <CardDescription>Every subscription comes with these essential features</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              'Unlimited Vehicle Registration',
              'Expense Tracking & Analytics',
              'Document Management',
              'Real-time Notifications',
              'Service History Records',
              'Vendor Network Access',
              'Mobile App Access',
              'Data Security & Privacy',
            ].map((feature, index) => (
              <div key={index} className="flex items-center gap-2 p-3 rounded-lg bg-secondary/50">
                <Check className="h-4 w-4 text-primary shrink-0" />
                <span className="text-sm">{feature}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Checkout Dialog */}
      <Dialog open={isCheckoutOpen} onOpenChange={setIsCheckoutOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Complete Your Purchase</DialogTitle>
            <DialogDescription>
              You're subscribing to the {selectedPlan?.name} plan
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Plan Summary */}
            <Card className="bg-secondary/50">
              <CardContent className="pt-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">{selectedPlan?.name}</span>
                  <span className="text-lg font-bold">₹{selectedPlan?.price}</span>
                </div>
                <div className="text-sm text-muted-foreground">
                  Billed {selectedPlan?.period}ly • Inc. GST
                </div>
              </CardContent>
            </Card>

            {/* Mock Payment Form */}
            <div className="space-y-3">
              <div>
                <Label htmlFor="card">Card Number</Label>
                <Input id="card" placeholder="4242 4242 4242 4242" defaultValue="4242 4242 4242 4242" disabled={isProcessing} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="expiry">Expiry</Label>
                  <Input id="expiry" placeholder="MM/YY" defaultValue="12/25" disabled={isProcessing} />
                </div>
                <div>
                  <Label htmlFor="cvv">CVV</Label>
                  <Input id="cvv" placeholder="123" defaultValue="123" type="password" disabled={isProcessing} />
                </div>
              </div>
            </div>

            <div className="bg-amber-50 dark:bg-amber-950 p-3 rounded-lg border border-amber-200 dark:border-amber-800">
              <p className="text-xs text-center text-amber-800 dark:text-amber-200">
                🔒 Secure payment processing
              </p>
            </div>
          </div>

          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button
              variant="outline"
              onClick={() => setIsCheckoutOpen(false)}
              disabled={isProcessing}
              className="w-full sm:w-auto"
            >
              Cancel
            </Button>
            <Button
              onClick={handleCheckout}
              disabled={isProcessing}
              className="w-full sm:w-auto"
            >
              {isProcessing ? (
                <>
                  <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent" />
                  Processing...
                </>
              ) : (
                <>
                  Pay ₹{selectedPlan?.price}
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
