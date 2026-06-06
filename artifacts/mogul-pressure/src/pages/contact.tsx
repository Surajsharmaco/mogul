import { SEO } from "@/components/seo";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { useEffect } from "react";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(10, { message: "Please enter a valid phone number." }),
  service: z.string({ required_error: "Please select a service." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

export default function Contact() {
  const { toast } = useToast();
  const [location] = useLocation();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    },
  });

  // Pre-select service if passed in URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get('service');
    if (serviceParam) {
      // Map URL params to select values
      const validServices = ["real-estate", "investment", "business", "research", "evaluation", "general"];
      if (validServices.includes(serviceParam)) {
        form.setValue('service', serviceParam);
      } else if (serviceParam === 'investment-strategy') {
        form.setValue('service', 'investment');
      } else if (serviceParam === 'business-growth') {
        form.setValue('service', 'business');
      } else if (serviceParam === 'market-research') {
        form.setValue('service', 'research');
      } else if (serviceParam === 'project-evaluation') {
        form.setValue('service', 'evaluation');
      }
    }
  }, [form, location]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    // Simulate API call
    setTimeout(() => {
      console.log(values);
      toast({
        title: "Message Sent Successfully",
        description: "A member of our team will contact you within 24 hours.",
      });
      form.reset();
    }, 1000);
  }

  return (
    <>
      <SEO 
        title="Contact Us" 
        description="Get in touch with MOGUL PRESSURE LLC. Schedule a consultation for strategic business and real estate consulting."
      />
      
      {/* Hero */}
      <section className="bg-foreground text-white py-20">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Contact Us</h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Connect with our firm to discuss how we can partner to achieve your strategic objectives.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-5 gap-12 items-start">
            
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-2xl font-serif font-bold text-foreground mb-6">Corporate Office</h2>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="bg-white p-3 rounded-md shadow-sm border border-border mr-4">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Address</h3>
                      <p className="text-muted-foreground">
                        MOGUL PRESSURE LLC<br />
                        1124 S MacArthur Blvd #1<br />
                        Springfield, IL 62704, USA
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-white p-3 rounded-md shadow-sm border border-border mr-4">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Phone</h3>
                      <p className="text-muted-foreground">737-292-2260</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-white p-3 rounded-md shadow-sm border border-border mr-4">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Email</h3>
                      <p className="text-muted-foreground">info@mogulpressure.com</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-white p-3 rounded-md shadow-sm border border-border mr-4">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Business Hours</h3>
                      <p className="text-muted-foreground">Monday - Friday: 9:00 AM - 5:00 PM CST</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-sidebar rounded-lg border border-border overflow-hidden h-64 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-foreground/5 z-0"></div>
                <div className="text-center z-10 p-4">
                  <MapPin className="h-10 w-10 text-primary mx-auto mb-2 opacity-50" />
                  <p className="font-bold text-foreground">Springfield, IL</p>
                  <p className="text-sm text-muted-foreground">Map view available on live site</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3 bg-white p-8 md:p-10 rounded-xl shadow-sm border border-border">
              <h2 className="text-2xl font-serif font-bold text-foreground mb-8">Request a Consultation</h2>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground font-bold">Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} className="bg-muted" data-testid="input-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground font-bold">Email Address</FormLabel>
                          <FormControl>
                            <Input placeholder="john@company.com" {...field} className="bg-muted" data-testid="input-email" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground font-bold">Phone Number</FormLabel>
                          <FormControl>
                            <Input placeholder="(555) 123-4567" {...field} className="bg-muted" data-testid="input-phone" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="service"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground font-bold">Service Needed</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-muted" data-testid="select-service">
                                <SelectValue placeholder="Select a service" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="real-estate">Real Estate Consulting</SelectItem>
                              <SelectItem value="investment">Investment Strategy Consulting</SelectItem>
                              <SelectItem value="business">Business Growth Consulting</SelectItem>
                              <SelectItem value="research">Market Research & Analysis</SelectItem>
                              <SelectItem value="evaluation">Project Evaluation Services</SelectItem>
                              <SelectItem value="general">General Inquiry</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-foreground font-bold">Message / Project Details</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Please provide brief details about your inquiry..." 
                            className="min-h-[150px] bg-muted resize-none" 
                            {...field} 
                            data-testid="input-message"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-6" data-testid="button-submit-contact">
                    Submit Inquiry
                  </Button>
                </form>
              </Form>
            </div>
            
          </div>
        </div>
      </section>
    </>
  );
}
