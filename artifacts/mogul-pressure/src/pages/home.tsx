import { SEO } from "@/components/seo";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, TrendingUp, Briefcase, BarChart3, ClipboardCheck, ArrowRight, CheckCircle2 } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";

export default function Home() {
  const services = [
    {
      title: "Real Estate Consulting",
      description: "Expert guidance for property acquisitions, development, and portfolio optimization.",
      icon: <Building2 className="h-10 w-10 text-primary mb-4" />
    },
    {
      title: "Investment Strategy",
      description: "Data-driven investment planning to maximize returns and mitigate risk.",
      icon: <TrendingUp className="h-10 w-10 text-primary mb-4" />
    },
    {
      title: "Business Growth",
      description: "Strategic frameworks to scale your business operations and increase profitability.",
      icon: <Briefcase className="h-10 w-10 text-primary mb-4" />
    },
    {
      title: "Market Research",
      description: "Comprehensive analysis of market trends to inform your strategic decisions.",
      icon: <BarChart3 className="h-10 w-10 text-primary mb-4" />
    },
    {
      title: "Project Evaluation",
      description: "Thorough assessment of potential projects to ensure viability and success.",
      icon: <ClipboardCheck className="h-10 w-10 text-primary mb-4" />
    }
  ];

  const process = [
    { step: "01", title: "Discovery", desc: "Understanding your current position, challenges, and ultimate objectives." },
    { step: "02", title: "Analysis", desc: "In-depth research and evaluation of your business or portfolio." },
    { step: "03", title: "Strategy", desc: "Developing a customized, actionable plan aligned with your goals." },
    { step: "04", title: "Execution", desc: "Implementing the strategy with clear milestones and KPIs." }
  ];

  const testimonials = [
    {
      quote: "MOGUL PRESSURE LLC completely transformed our approach to commercial real estate. Their insights were invaluable to our latest acquisition.",
      author: "James T.",
      role: "Investment Firm Director"
    },
    {
      quote: "The strategic planning provided by their team allowed our business to scale operations by 40% in just one year without compromising quality.",
      author: "Sarah M.",
      role: "CEO, Tech Solutions"
    },
    {
      quote: "Professional, analytical, and results-driven. They bring a level of gravitas to consulting that is hard to find elsewhere.",
      author: "David L.",
      role: "Real Estate Developer"
    }
  ];

  const faqs = [
    {
      q: "What industries do you specialize in?",
      a: "While our core expertise lies in real estate and general business consulting, our strategic frameworks apply across various sectors including finance, development, and corporate operations."
    },
    {
      q: "How does the initial consultation work?",
      a: "The initial consultation is a discovery session where we assess your needs, evaluate your current position, and determine how our expertise aligns with your objectives."
    },
    {
      q: "Do you work with clients outside of Illinois?",
      a: "Yes, while we are based in Springfield, IL, we serve investors, entrepreneurs, and businesses across the entire United States."
    },
    {
      q: "What is your approach to investment strategy?",
      a: "Our approach is highly analytical and data-driven. We prioritize risk mitigation while identifying opportunities with the highest potential for sustainable growth."
    },
    {
      q: "How long is a typical consulting engagement?",
      a: "Engagement lengths vary depending on the scope of the project. We offer both short-term project evaluations and long-term strategic advisory retainers."
    }
  ];

  return (
    <>
      <SEO 
        title="Home" 
        description="MOGUL PRESSURE LLC provides strategic consulting solutions for real estate growth and business success across the US."
      />
      
      {/* Hero Section */}
      <section className="relative bg-foreground text-white py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight mb-6">
              Strategic Consulting Solutions for Real Estate Growth & Business Success
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl">
              MOGUL PRESSURE LLC helps investors, entrepreneurs, and businesses navigate opportunities through expert consulting, strategic planning, and market insights.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg w-full sm:w-auto" data-testid="hero-btn-primary">
                  Book Consultation
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline" className="border-white/20 text-foreground bg-white hover:bg-white/90 text-lg w-full sm:w-auto" data-testid="hero-btn-secondary">
                  Explore Services
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">Commanding Excellence in Consulting</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Based in Springfield, IL, MOGUL PRESSURE LLC is a premier consulting firm dedicated to elevating your business and real estate endeavors. We build trust through structured, analytical, and transparent processes.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                Our approach is rooted in gravitas and precision. We cut through the noise to deliver clear, actionable strategies that drive tangible results.
              </p>
              <Link href="/about" className="inline-flex items-center text-primary font-bold hover:underline" data-testid="about-preview-link">
                Read our full story <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-muted rounded-lg aspect-[4/3] w-full overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-foreground/5"></div>
              {/* Image placeholder or real image if available */}
              <div className="w-full h-full bg-sidebar border border-border flex items-center justify-center">
                 <Building2 className="w-24 h-24 text-primary opacity-20" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Our Expertise</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive consulting services designed to optimize performance and accelerate growth.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full border-border hover:border-primary/50 transition-colors bg-white">
                  <CardHeader>
                    {service.icon}
                    <CardTitle className="font-serif text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base text-muted-foreground">{service.description}</CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="lg:col-span-1 md:col-span-2"
            >
              <Card className="h-full bg-foreground text-white border-none flex flex-col justify-center items-center text-center p-8">
                <h3 className="font-serif text-2xl font-bold mb-4">Ready to elevate your strategy?</h3>
                <Link href="/services">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground" data-testid="all-services-btn">
                    View All Services
                  </Button>
                </Link>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Our Approach</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A structured, analytical process designed to yield maximum results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {process.map((p, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative"
              >
                <div className="text-5xl font-serif font-bold text-muted mb-4 opacity-50">{p.step}</div>
                <h3 className="text-xl font-bold mb-2 text-foreground">{p.title}</h3>
                <p className="text-muted-foreground">{p.desc}</p>
                {i < process.length - 1 && (
                  <div className="hidden md:block absolute top-8 right-0 w-full h-[1px] bg-border transform translate-x-1/2"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us & Testimonials */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Why Choose Us */}
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-8">Why Partner With Us</h2>
              <div className="space-y-6">
                {[
                  "Data-driven strategies backed by rigorous market research.",
                  "Executive-level guidance with uncompromising professionalism.",
                  "Transparent communication and commitment to compliance.",
                  "Tailored solutions designed specifically for your unique objectives.",
                  "US-based expertise with nationwide industry insights."
                ].map((item, i) => (
                  <div key={i} className="flex items-start">
                    <CheckCircle2 className="h-6 w-6 text-primary mr-4 shrink-0" />
                    <p className="text-lg text-muted-foreground">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonials */}
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-8">Client Success</h2>
              <div className="space-y-6">
                {testimonials.map((t, i) => (
                  <Card key={i} className="bg-white border-border">
                    <CardContent className="p-6">
                      <p className="text-muted-foreground italic mb-4">"{t.quote}"</p>
                      <div>
                        <p className="font-bold text-foreground">{t.author}</p>
                        <p className="text-sm text-primary">{t.role}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Frequently Asked Questions</h2>
          </div>
          
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-border">
                <AccordionTrigger className="text-left font-bold text-lg hover:text-primary transition-colors" data-testid={`faq-trigger-${i}`}>
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-foreground text-white py-16">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Ready to Optimize Your Strategy?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Schedule a consultation today to discuss how MOGUL PRESSURE LLC can drive your success.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6" data-testid="bottom-cta-btn">
              Book Consultation Now
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}
