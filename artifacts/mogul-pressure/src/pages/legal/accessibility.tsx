import { SEO } from "@/components/seo";

export default function Accessibility() {
  return (
    <>
      <SEO 
        title="Accessibility Statement" 
        description="Accessibility Statement for MOGUL PRESSURE LLC."
      />
      <div className="bg-muted min-h-screen py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="bg-white p-8 md:p-12 rounded-xl shadow-sm border border-border">
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Accessibility Statement</h1>
            <p className="text-muted-foreground mb-8">Last Updated: June 2025</p>
            
            <div className="prose prose-lg max-w-none text-muted-foreground prose-headings:text-foreground prose-headings:font-serif prose-headings:font-bold">
              <h2>Our Commitment</h2>
              <p>
                MOGUL PRESSURE LLC is committed to ensuring digital accessibility for people with disabilities. We are continually improving the user experience for everyone and applying the relevant accessibility standards to guarantee we provide equal access to all users.
              </p>

              <h2>Conformance Status</h2>
              <p>
                We are actively working to conform our website to the Web Content Accessibility Guidelines (WCAG) 2.1 level AA standards. These guidelines explain how to make web content more accessible for people with disabilities and user-friendly for everyone.
              </p>

              <h2>Feedback and Requests</h2>
              <p>
                We welcome your feedback on the accessibility of the MOGUL PRESSURE LLC website. If you encounter any accessibility barriers on our site, or if you require assistance or specific accommodations to access our services, please contact us immediately.
              </p>

              <p>
                <strong>Contact Information:</strong><br />
                Phone: 737-292-2260<br />
                Email: info@mogulpressure.com<br />
                Address: 1124 S MacArthur Blvd #1, Springfield, IL 62704, USA
              </p>

              <p>
                We aim to respond to accessibility feedback and requests within 3 business days, and we will work with you to provide the information, item, or transaction you seek through an alternate communication method that is accessible for you.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
