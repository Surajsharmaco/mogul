import { SEO } from "@/components/seo";

export default function Terms() {
  return (
    <>
      <SEO 
        title="Terms & Conditions" 
        description="Terms & Conditions for MOGUL PRESSURE LLC."
      />
      <div className="bg-muted min-h-screen py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="bg-white p-8 md:p-12 rounded-xl shadow-sm border border-border">
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Terms & Conditions</h1>
            <p className="text-muted-foreground mb-8">Last Updated: June 2025</p>
            
            <div className="prose prose-lg max-w-none text-muted-foreground prose-headings:text-foreground prose-headings:font-serif prose-headings:font-bold prose-a:text-primary hover:prose-a:text-primary/80">
              <h2>1. Acceptance of Terms</h2>
              <p>
                These Terms and Conditions ("Terms") govern your access to and use of the website and services provided by MOGUL PRESSURE LLC ("we," "us," or "our"). By accessing our website or engaging our services, you agree to be bound by these Terms. If you do not agree with any part of these Terms, you must not use our website or services.
              </p>

              <h2>2. Consulting Services Disclaimer</h2>
              <p>
                MOGUL PRESSURE LLC provides strategic business and real estate consulting services. All information, analysis, and recommendations are provided for informational and strategic purposes only. We do not guarantee specific financial outcomes, investment returns, or business results. Clients are responsible for conducting their own due diligence and making their own business and investment decisions.
              </p>

              <h2>3. Payment Terms</h2>
              <p>
                Payment terms for our consulting services are detailed in the specific Statement of Work (SOW) or consulting agreement provided to each client. Unless otherwise specified, all fees are due upon receipt of invoice. Late payments may result in the suspension of services.
              </p>

              <h2>4. Intellectual Property</h2>
              <p>
                All content, materials, frameworks, reports, and strategies provided by MOGUL PRESSURE LLC are the intellectual property of the company and are protected by applicable copyright and intellectual property laws. Clients are granted a limited, non-exclusive, non-transferable license to use the materials provided solely for their internal business purposes.
              </p>

              <h2>5. Limitation of Liability</h2>
              <p>
                To the maximum extent permitted by law, MOGUL PRESSURE LLC shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses resulting from (a) your access to or use of or inability to access or use the services; (b) any conduct or content of any third party on the services; or (c) unauthorized access, use, or alteration of your transmissions or content.
              </p>

              <h2>6. User Responsibilities</h2>
              <p>
                When engaging our services, you agree to provide accurate, current, and complete information necessary for us to perform our consulting duties. You agree not to use our website or services for any unlawful purpose or in any way that violates these Terms.
              </p>

              <h2>7. Governing Law and Dispute Resolution</h2>
              <p>
                These Terms shall be governed by and construed in accordance with the laws of the State of Illinois, without regard to its conflict of law principles. Any dispute arising from or relating to the subject matter of these Terms shall be finally settled by arbitration in Springfield, Illinois.
              </p>

              <h2>8. Account Termination</h2>
              <p>
                We reserve the right to terminate or suspend access to our services immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
              </p>

              <h2>9. Contact Information</h2>
              <p>
                For questions regarding these Terms, please contact us at:
              </p>
              <p>
                <strong>MOGUL PRESSURE LLC</strong><br />
                1124 S MacArthur Blvd #1<br />
                Springfield, IL 62704, USA<br />
                Phone: 737-292-2260<br />
                Email: info@mogulpressure.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
