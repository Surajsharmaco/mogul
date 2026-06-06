import { SEO } from "@/components/seo";

export default function Disclaimer() {
  return (
    <>
      <SEO 
        title="Disclaimer" 
        description="Legal Disclaimer for MOGUL PRESSURE LLC."
      />
      <div className="bg-muted min-h-screen py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="bg-white p-8 md:p-12 rounded-xl shadow-sm border border-border">
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Disclaimer</h1>
            <p className="text-muted-foreground mb-8">Last Updated: June 2025</p>
            
            <div className="prose prose-lg max-w-none text-muted-foreground prose-headings:text-foreground prose-headings:font-serif prose-headings:font-bold">
              <h2>Informational Purposes Only</h2>
              <p>
                The information, strategies, and materials provided by MOGUL PRESSURE LLC on this website, in reports, and during consultations are for informational and educational purposes only. Our content does not constitute financial, legal, tax, or professional investment advice.
              </p>

              <h2>No Guarantee of Investment Returns</h2>
              <p>
                Real estate and business investments inherently involve risk, including the potential loss of principal. MOGUL PRESSURE LLC makes absolutely no guarantee regarding the financial performance, return on investment (ROI), or profitability of any strategy, property, or business venture discussed or recommended. Past performance is not indicative of future results.
              </p>

              <h2>No Guarantee of Business Outcomes</h2>
              <p>
                While our business growth strategies are rooted in extensive research and industry best practices, MOGUL PRESSURE LLC cannot guarantee specific business outcomes, revenue increases, or operational successes. Market conditions, economic shifts, and internal execution significantly impact results.
              </p>

              <h2>User Responsibility</h2>
              <p>
                You acknowledge and agree that you are fully responsible for your own business and investment decisions. You should conduct your own independent due diligence and consult with your own legal, tax, and financial advisors before making any investment or implementing any major strategic business changes. MOGUL PRESSURE LLC shall not be held liable for any losses or damages resulting from actions taken based on our consulting services or website content.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
