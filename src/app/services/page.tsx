'use client';
import {
  Car,
  Paintbrush,
  Sparkles,
  Wrench,
  ShieldCheck,
  Battery,
  Calendar,
  MapPin,
  Star,
  Clock,
  IndianRupee,
  ArrowRight,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

import { PageHeader } from '@/components/common/page-header';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
  CardContent,
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { vehicles } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

const serviceOptions = [
  {
    icon: Wrench,
    title: 'General Service',
    description: 'Routine maintenance and check-ups.',
    price: '₹1,500 - ₹3,000',
    duration: '2-3 hours',
    color: 'text-blue-500',
    bgColor: 'bg-blue-100 dark:bg-blue-900/30',
  },
  {
    icon: Paintbrush,
    title: 'Denting & Painting',
    description: 'Body repair and paint jobs.',
    price: '₹5,000 - ₹20,000',
    duration: '2-3 days',
    color: 'text-purple-500',
    bgColor: 'bg-purple-100 dark:bg-purple-900/30',
  },
  {
    icon: Sparkles,
    title: 'Car Wash & Detailing',
    description: 'Deep cleaning and restoration.',
    price: '₹500 - ₹2,000',
    duration: '1-2 hours',
    color: 'text-cyan-500',
    bgColor: 'bg-cyan-100 dark:bg-cyan-900/30',
  },
  {
    icon: ShieldCheck,
    title: 'Insurance Claim',
    description: 'Hassle-free insurance claim process.',
    price: 'As per coverage',
    duration: '5-7 days',
    color: 'text-green-500',
    bgColor: 'bg-green-100 dark:bg-green-900/30',
  },
  {
    icon: Battery,
    title: 'Battery Replacement',
    description: 'Check and replace car battery.',
    price: '₹3,000 - ₹8,000',
    duration: '30 mins',
    color: 'text-yellow-500',
    bgColor: 'bg-yellow-100 dark:bg-yellow-900/30',
  },
  {
    icon: Car,
    title: 'Custom Repairs',
    description: 'Specific repairs and diagnostics.',
    price: 'Varies',
    duration: 'Varies',
    color: 'text-orange-500',
    bgColor: 'bg-orange-100 dark:bg-orange-900/30',
  },
];

const vendors = [
  {
    id: '1',
    name: 'AutoCare Service Center',
    rating: 4.8,
    reviews: 234,
    distance: '1.2 km',
    specialties: ['General Service', 'Battery Replacement'],
  },
  {
    id: '2',
    name: 'Premium Motors Workshop',
    rating: 4.6,
    reviews: 156,
    distance: '2.5 km',
    specialties: ['Denting & Painting', 'Custom Repairs'],
  },
  {
    id: '3',
    name: 'Quick Fix Garage',
    rating: 4.9,
    reviews: 312,
    distance: '0.8 km',
    specialties: ['General Service', 'Car Wash & Detailing'],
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

type ServiceOption = typeof serviceOptions[0];

export default function BookServicePage() {
  const { toast } = useToast();
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceOption | null>(null);
  const [step, setStep] = useState(1);
  const [selectedVehicle, setSelectedVehicle] = useState('');
  const [selectedVendor, setSelectedVendor] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleServiceSelect = (service: ServiceOption) => {
    setSelectedService(service);
    setIsBookingOpen(true);
    setStep(1);
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast({
      title: 'Service Booking Confirmed! 🎉',
      description: `Your ${selectedService?.title} has been scheduled. A vendor will contact you shortly.`,
    });
    
    setIsSubmitting(false);
    setIsBookingOpen(false);
    // Reset form
    setSelectedVehicle('');
    setSelectedVendor('');
    setSelectedDate('');
    setSelectedTime('');
    setNotes('');
  };

  const canProceed = () => {
    if (step === 1) return selectedVehicle;
    if (step === 2) return selectedVendor;
    if (step === 3) return selectedDate && selectedTime;
    return false;
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <PageHeader
        title="Book a Service"
        description="Choose from a wide range of services for your vehicle."
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {serviceOptions.map((option) => (
          <motion.div key={option.title} variants={itemVariants}>
            <Card className="h-full flex flex-col hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className={`p-3 rounded-lg ${option.bgColor} mb-3`}>
                    <option.icon className={`h-6 w-6 ${option.color}`} />
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {option.duration}
                  </Badge>
                </div>
                <CardTitle className="text-lg">{option.title}</CardTitle>
                <CardDescription className="pt-1">
                  {option.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <IndianRupee className="h-4 w-4" />
                  <span>{option.price}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full"
                  onClick={() => handleServiceSelect(option)}
                >
                  Book Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Booking Dialog */}
      <Dialog open={isBookingOpen} onOpenChange={setIsBookingOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Book {selectedService?.title}</DialogTitle>
            <DialogDescription>
              Step {step} of 3 - {step === 1 ? 'Select Vehicle' : step === 2 ? 'Choose Vendor' : 'Schedule Appointment'}
            </DialogDescription>
          </DialogHeader>

          <div className="py-4">
            {/* Step 1: Select Vehicle */}
            {step === 1 && (
              <div className="space-y-4">
                <Label>Select Vehicle</Label>
                <RadioGroup value={selectedVehicle} onValueChange={setSelectedVehicle}>
                  {vehicles.map((vehicle) => (
                    <div key={vehicle.id} className="flex items-center space-x-3 border rounded-lg p-3 hover:bg-accent cursor-pointer">
                      <RadioGroupItem value={vehicle.id} id={vehicle.id} />
                      <Label htmlFor={vehicle.id} className="flex-1 cursor-pointer">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">{vehicle.name}</p>
                            <p className="text-sm text-muted-foreground">{vehicle.number}</p>
                          </div>
                          <Badge variant="outline">{vehicle.type}</Badge>
                        </div>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            )}

            {/* Step 2: Choose Vendor */}
            {step === 2 && (
              <div className="space-y-4">
                <Label>Choose Service Provider</Label>
                <RadioGroup value={selectedVendor} onValueChange={setSelectedVendor}>
                  {vendors.map((vendor) => (
                    <div key={vendor.id} className="flex items-center space-x-3 border rounded-lg p-4 hover:bg-accent cursor-pointer">
                      <RadioGroupItem value={vendor.id} id={vendor.id} />
                      <Label htmlFor={vendor.id} className="flex-1 cursor-pointer">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <p className="font-medium">{vendor.name}</p>
                            <div className="flex items-center gap-1 text-sm">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span>{vendor.rating}</span>
                              <span className="text-muted-foreground">({vendor.reviews})</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              <span>{vendor.distance}</span>
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {vendor.specialties.slice(0, 2).map((spec, i) => (
                                <Badge key={i} variant="secondary" className="text-xs">
                                  {spec}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            )}

            {/* Step 3: Schedule */}
            {step === 3 && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date">Preferred Date</Label>
                    <input
                      id="date"
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time">Preferred Time</Label>
                    <Select value={selectedTime} onValueChange={setSelectedTime}>
                      <SelectTrigger id="time">
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="09:00">9:00 AM</SelectItem>
                        <SelectItem value="10:00">10:00 AM</SelectItem>
                        <SelectItem value="11:00">11:00 AM</SelectItem>
                        <SelectItem value="12:00">12:00 PM</SelectItem>
                        <SelectItem value="14:00">2:00 PM</SelectItem>
                        <SelectItem value="15:00">3:00 PM</SelectItem>
                        <SelectItem value="16:00">4:00 PM</SelectItem>
                        <SelectItem value="17:00">5:00 PM</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    placeholder="Any specific requirements or issues to mention..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                  />
                </div>
              </div>
            )}
          </div>

          <DialogFooter className="flex-col sm:flex-row gap-2">
            {step > 1 && (
              <Button variant="outline" onClick={handleBack} disabled={isSubmitting}>
                Back
              </Button>
            )}
            {step < 3 ? (
              <Button onClick={handleNext} disabled={!canProceed()} className="flex-1">
                Next
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button onClick={handleSubmit} disabled={!canProceed() || isSubmitting} className="flex-1">
                {isSubmitting ? (
                  <>
                    <Clock className="mr-2 h-4 w-4 animate-spin" />
                    Confirming...
                  </>
                ) : (
                  'Confirm Booking'
                )}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
