import { SEO } from "@/components/seo";

export default function RefundPolicy() {
  return (
    <>
      <SEO 
        title="Refund Policy" 
        description="Refund and Cancellation Policy for MOGUL PRESSURE LLC."
      />
      <div className="bg-muted min-h-screen py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="bg-white p-8 md:p-12 rounded-xl shadow-sm border border-border">
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Refund & Cancellation Policy</h1>
            <p className="text-muted-foreground mb-8">Last Updated: June 2025</p>
            
            <div className="prose prose-lg max-w-none text-muted-foreground prose-headings:text-foreground prose-headings:font-serif prose-headings:font-bold prose-a:text-primary hover:prose-a:text-primary/80">
              <p>
                At MOGUL PRESSURE LLC, we strive to deliver exceptional value and strategic insight through our consulting services. We understand that circumstances may change, and we have established the following customer-friendly policy regarding refunds and cancellations.
              </p>

              <h2>Consultation Services</h2>
              <p>
                Consultation fees and advisory retainers are generally non-refundable once the service has been rendered. However, if you are unsatisfied with the initial discovery session or the initial phase of our engagement, your case may be eligible for review.
              </p>

              <h2>Refund Requests</h2>
              <p>
                If you believe you are entitled to a refund for services not rendered or due to exceptional circumstances, you must submit a refund request in writing to info@mogulpressure.com within 30 days of the purchase date or the date the specific service was scheduled to commence.
              </p>

              <h2>Verification Process</h2>
              <p>
                Upon receiving a written request, our management team will review the claim. This verification process may take up to 30 business days. During this time, the company may request supporting documents or schedule a brief call to understand the nature of the dissatisfaction.
              </p>

              <h2>Approved Refunds</h2>
              <p>
                If your refund request is approved, the funds will be returned to the original payment method used during the transaction. Please note that depending on your bank or credit card provider, it may take an additional 5-10 business days for the credit to post to your account.
              </p>

              <h2>Partial Refunds</h2>
              <p>
                In cases where a project has been partially completed, MOGUL PRESSURE LLC reserves the right to issue a partial refund, prorated based on the amount of work, research, and analysis already completed prior to the cancellation request.
              </p>

              <h2>Cancellations</h2>
              <p>
                Clients may cancel ongoing retainer agreements according to the termination clause specified in their individual Statement of Work (SOW). Cancellation requests must be submitted in writing.
              </p>

              <h2>Fraudulent Requests</h2>
              <p>
                MOGUL PRESSURE LLC takes fraudulent chargebacks and refund requests seriously. Any request deemed fraudulent will be rejected, and we reserve the right to dispute fraudulent chargebacks through appropriate legal and financial channels. Proof of purchase is required for all refund claims.
              </p>

              <h2>Contact Us</h2>
              <p>
                To initiate a cancellation or request a refund review, please contact:
              </p>
              <p>
                <strong>MOGUL PRESSURE LLC</strong><br />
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
