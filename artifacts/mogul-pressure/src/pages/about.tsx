import { SEO } from "@/components/seo";
import { motion } from "framer-motion";
import { Shield, Target, Award, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  return (
    <>
      <SEO 
        title="About Us" 
        description="Learn about MOGUL PRESSURE LLC, our mission, vision, and commitment to excellence in business and real estate consulting."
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
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">About MOGUL PRESSURE LLC</h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              We are a premier business and real estate consulting firm dedicated to fostering growth, maximizing returns, and delivering strategic clarity.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center mb-4">
                <Target className="h-8 w-8 text-primary mr-3" />
                <h2 className="text-3xl font-serif font-bold text-foreground">Our Mission</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To empower investors, entrepreneurs, and businesses with the strategic insights, market intelligence, and structural frameworks required to navigate complex opportunities and achieve sustainable success.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center mb-4">
                <Award className="h-8 w-8 text-primary mr-3" />
                <h2 className="text-3xl font-serif font-bold text-foreground">Our Vision</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To be the most trusted and authoritative consulting firm in the United States, recognized for our unwavering professionalism, analytical rigor, and commitment to our clients' bottom-line results.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Narrative */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-8 text-center">A Professional Approach</h2>
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p>
                Based in Springfield, IL, MOGUL PRESSURE LLC operates on the principle that trust is built through structure, not decoration. In a marketplace often crowded with noise, we provide clarity.
              </p>
              <p>
                Our approach is deeply analytical. We do not rely on intuition alone; we rely on data, extensive market research, and proven strategic frameworks. Whether you are navigating a complex real estate acquisition or seeking to scale operations within your enterprise, we provide the executive-level guidance necessary to mitigate risk and capture value.
              </p>
              <p>
                We view ourselves as an extension of your leadership team. When you engage with MOGUL PRESSURE LLC, you are gaining a partner committed to your long-term success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-12 text-center">Our Commitments</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border bg-muted/50">
              <CardContent className="pt-6">
                <Shield className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-3 text-foreground">Compliance & Transparency</h3>
                <p className="text-muted-foreground">
                  We operate with the highest ethical standards. Our methodologies are fully transparent, and our operations strictly adhere to all relevant regulations and compliance requirements.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-border bg-muted/50">
              <CardContent className="pt-6">
                <Users className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-3 text-foreground">US-Based Expertise</h3>
                <p className="text-muted-foreground">
                  As a proud US-based company, we understand the nuances of domestic markets. We bring a localized understanding paired with broad macroeconomic insights to every client engagement.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-muted/50">
              <CardContent className="pt-6">
                <Target className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-3 text-foreground">Results-Oriented</h3>
                <p className="text-muted-foreground">
                  We measure our success entirely by the success of our clients. Every strategy, report, and recommendation is designed to drive measurable improvements to your bottom line.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
