import { SEO } from "@/components/seo";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Building2, TrendingUp, Briefcase, BarChart3, ClipboardCheck, ArrowRight } from "lucide-react";

export default function Services() {
  const services = [
    {
      id: "real-estate",
      title: "Real Estate Consulting",
      icon: <Building2 className="h-12 w-12 text-primary" />,
      overview: "Expert guidance for property acquisitions, development, and portfolio optimization. We help investors identify undervalued assets, analyze zoning and development potential, and structure deals for maximum efficiency.",
      benefits: [
        "Identify high-yield investment properties",
        "Navigate complex zoning and regulatory environments",
        "Optimize property management and operational structures",
        "Develop comprehensive exit strategies"
      ],
      process: "We conduct a thorough asset evaluation, followed by market positioning analysis, financial modeling, and the execution of a tailored acquisition or disposition strategy."
    },
    {
      id: "investment-strategy",
      title: "Investment Strategy Consulting",
      icon: <TrendingUp className="h-12 w-12 text-primary" />,
      overview: "Data-driven investment planning to maximize returns and mitigate risk. We build resilient portfolios tailored to your specific risk tolerance, timeline, and financial objectives.",
      benefits: [
        "Customized portfolio diversification",
        "Risk mitigation and stress testing",
        "Long-term wealth preservation strategies",
        "Alignment with macroeconomic trends"
      ],
      process: "Beginning with a deep dive into your financial objectives and risk profile, we construct a diversified allocation model, stress-test the strategy against historical data, and provide ongoing advisory."
    },
    {
      id: "business-growth",
      title: "Business Growth Consulting",
      icon: <Briefcase className="h-12 w-12 text-primary" />,
      overview: "Strategic frameworks to scale your business operations and increase profitability. We analyze your operational bottlenecks, identify new revenue streams, and build the infrastructure needed for sustainable scaling.",
      benefits: [
        "Operational efficiency optimization",
        "Scalable infrastructure development",
        "Market expansion strategies",
        "Revenue stream diversification"
      ],
      process: "We audit your current operations, identify inefficiencies, develop a scalable growth roadmap, and assist your leadership team in executing the new organizational strategy."
    },
    {
      id: "market-research",
      title: "Market Research & Analysis",
      icon: <BarChart3 className="h-12 w-12 text-primary" />,
      overview: "Comprehensive analysis of market trends to inform your strategic decisions. We provide institutional-grade intelligence on consumer behavior, competitor positioning, and emerging industry trends.",
      benefits: [
        "Institutional-grade competitive intelligence",
        "Consumer demographic and behavioral analysis",
        "Macro and micro-economic trend forecasting",
        "Data-backed validation for strategic pivots"
      ],
      process: "We define the research parameters, aggregate quantitative and qualitative data, synthesize the findings into actionable insights, and deliver a comprehensive executive brief."
    },
    {
      id: "project-evaluation",
      title: "Project Evaluation Services",
      icon: <ClipboardCheck className="h-12 w-12 text-primary" />,
      overview: "Thorough assessment of potential projects to ensure viability and success. Before you commit capital, we rigorously evaluate the feasibility, financial projections, and risk profile of your proposed endeavor.",
      benefits: [
        "Objective third-party feasibility studies",
        "Rigorous financial modeling and projections",
        "Identification of hidden risk factors",
        "Resource allocation optimization"
      ],
      process: "We review all project documentation, conduct independent financial modeling, assess external risk factors, and deliver a definitive go/no-go recommendation with strategic caveats."
    }
  ];

  return (
    <>
      <SEO 
        title="Services" 
        description="Explore our premium consulting services including real estate consulting, investment strategy, business growth, market research, and project evaluation."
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
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Our Consulting Services</h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Precision-engineered strategies for complex business and real estate challenges. We deliver the insights you need to lead with confidence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 md:px-6">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div 
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-xl shadow-sm border border-border overflow-hidden"
              >
                <div className="grid lg:grid-cols-12">
                  <div className="lg:col-span-4 bg-sidebar p-8 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-border">
                    <div className="bg-foreground/5 w-20 h-20 rounded-full flex items-center justify-center mb-6">
                      {service.icon}
                    </div>
                    <h2 className="text-3xl font-serif font-bold text-foreground mb-4">{service.title}</h2>
                  </div>
                  
                  <div className="lg:col-span-8 p-8 md:p-12">
                    <div className="mb-8">
                      <h3 className="text-xl font-bold text-foreground mb-3 uppercase tracking-wider text-sm">Overview</h3>
                      <p className="text-lg text-muted-foreground leading-relaxed">{service.overview}</p>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-8 mb-8">
                      <div>
                        <h3 className="text-xl font-bold text-foreground mb-4 uppercase tracking-wider text-sm">Key Benefits</h3>
                        <ul className="space-y-2">
                          {service.benefits.map((benefit, i) => (
                            <li key={i} className="flex items-start">
                              <span className="text-primary mr-2 mt-1">•</span>
                              <span className="text-muted-foreground">{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-foreground mb-4 uppercase tracking-wider text-sm">Our Process</h3>
                        <p className="text-muted-foreground leading-relaxed">{service.process}</p>
                      </div>
                    </div>

                    <Link href={`/contact?service=${service.id}`}>
                      <Button className="bg-primary text-primary-foreground hover:bg-primary/90 group" data-testid={`service-cta-${service.id}`}>
                        Request Consultation <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-foreground text-white py-16 border-t border-sidebar-border">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-serif font-bold mb-6">Not Sure Where to Start?</h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Book a general discovery session and let our experts help identify the most critical areas for your growth.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8" data-testid="services-general-cta">
              Schedule Discovery Call
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}
