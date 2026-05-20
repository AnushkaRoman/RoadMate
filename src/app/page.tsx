'use client';

import { Car, ChevronRight, Fuel, ShieldCheck, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';

export default function LandingPage() {
  const featureVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.5,
      },
    }),
  };

  const features = [
    {
      icon: <Car className="w-8 h-8 text-primary" />,
      title: 'Vehicle Management',
      description:
        'Keep track of all your vehicles in one place, from cars to bikes.',
    },
    {
      icon: <Fuel className="w-8 h-8 text-primary" />,
      title: 'Fuel & Charge Finder',
      description: 'Locate the nearest fuel or EV charging stations with ease.',
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-primary" />,
      title: 'SOS Assistance',
      description: 'Get emergency roadside help with a single tap.',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-14 max-w-screen-2xl items-center px-4">
          <Link href="/" className="flex items-center gap-2 mr-6">
            <Icons.logo className="w-8 h-8 text-primary" />
            <span className="font-bold text-lg">RoadMate</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm flex-1">
            <Link
              href="#features"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Features
            </Link>
            <Link
              href="#pricing"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Pricing
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/login">Sign In</Link>
            </Button>
            <Button asChild>
              <Link href="/login">
                Get Started <ChevronRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="py-20 md:py-32 lg:py-40">
          <div className="container mx-auto max-w-screen-xl px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
                The Smart Companion for Every Driver
              </h1>
              <p className="max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground mb-10">
                RoadMate simplifies vehicle management, provides timely
                reminders, and offers peace of mind with intelligent roadside
                assistance. Focus on the drive, we'll handle the rest.
              </p>
              <div className="flex justify-center gap-4">
                <Button size="lg" asChild>
                  <Link href="/dashboard">Go to Dashboard</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="#features">Learn More</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="features" className="py-20 bg-secondary/20">
          <div className="container mx-auto max-w-screen-xl px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">
                Your All-in-One Vehicle Assistant
              </h2>
              <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
                From daily commutes to long road trips, RoadMate has you
                covered.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  className="p-8 bg-card rounded-xl shadow-lg border"
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.5 }}
                  variants={featureVariants}
                >
                  <div className="flex items-center justify-center h-16 w-16 bg-primary/10 rounded-full mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="py-20">
          <div className="container mx-auto max-w-screen-xl px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">
                Simple, Transparent Pricing
              </h2>
              <p className="text-muted-foreground mt-2">
                Choose the plan that fits your needs. Start free, upgrade anytime.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {/* Individual Plan */}
              <motion.div
                className="border rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5 }}
              >
                <div className="text-center">
                  <h3 className="text-xl font-semibold">Individual</h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    Perfect for solo vehicle owners
                  </p>
                  <div className="my-6">
                    <span className="text-4xl font-bold">₹99</span>
                    <span className="text-muted-foreground"> / month</span>
                  </div>
                  <ul className="text-sm space-y-2 text-left mb-6">
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>1 User Account</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Unlimited Vehicles</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>AI Fuel/Charge Locator</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>SOS Assistance</span>
                    </li>
                  </ul>
                  <Button className="w-full" variant="outline" asChild>
                    <Link href="/pricing">Get Started</Link>
                  </Button>
                </div>
              </motion.div>

              {/* Family Plan - Popular */}
              <motion.div
                className="border-2 border-primary rounded-xl p-6 shadow-xl hover:shadow-2xl transition-shadow relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                  Most Popular
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold">Family Plan</h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    Best for families with multiple drivers
                  </p>
                  <div className="my-6">
                    <span className="text-4xl font-bold">₹149</span>
                    <span className="text-muted-foreground"> / month</span>
                  </div>
                  <ul className="text-sm space-y-2 text-left mb-6">
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>2 User Accounts</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Unlimited Vehicles</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Priority SOS</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Shared Expense Tracking</span>
                    </li>
                  </ul>
                  <Button className="w-full" asChild>
                    <Link href="/pricing">Get Started</Link>
                  </Button>
                </div>
              </motion.div>

              {/* Yearly Plan */}
              <motion.div
                className="border rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="text-center">
                  <h3 className="text-xl font-semibold">Yearly</h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    Maximum savings for committed users
                  </p>
                  <div className="my-6">
                    <span className="text-4xl font-bold">₹999</span>
                    <span className="text-muted-foreground"> / year</span>
                    <div className="text-xs text-green-600 font-medium mt-1">Save 16%</div>
                  </div>
                  <ul className="text-sm space-y-2 text-left mb-6">
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>All Premium Features</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Advanced Analytics</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Priority Support 24/7</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Exclusive Vendor Discounts</span>
                    </li>
                  </ul>
                  <Button className="w-full" variant="outline" asChild>
                    <Link href="/pricing">Get Started</Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-6">
        <div className="container mx-auto max-w-screen-2xl px-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icons.logo className="w-6 h-6 text-primary" />
            <span className="font-semibold">RoadMate</span>
          </div>
          <p className="text-muted-foreground text-sm">
            &copy; {new Date().getFullYear()} RoadMate. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
