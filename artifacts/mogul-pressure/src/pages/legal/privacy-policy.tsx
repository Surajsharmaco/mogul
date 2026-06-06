import { SEO } from "@/components/seo";

export default function PrivacyPolicy() {
  return (
    <>
      <SEO 
        title="Privacy Policy" 
        description="Privacy Policy for MOGUL PRESSURE LLC."
      />
      <div className="bg-muted min-h-screen py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="bg-white p-8 md:p-12 rounded-xl shadow-sm border border-border">
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Privacy Policy</h1>
            <p className="text-muted-foreground mb-8">Last Updated: June 2025</p>
            
            <div className="prose prose-lg max-w-none text-muted-foreground prose-headings:text-foreground prose-headings:font-serif prose-headings:font-bold prose-a:text-primary hover:prose-a:text-primary/80">
              <p>
                MOGUL PRESSURE LLC ("Company", "we", "us", or "our") respects your privacy and is committed to protecting it through our compliance with this policy. This policy describes the types of information we may collect from you or that you may provide when you visit the website mogulpressure.com (our "Website") and our practices for collecting, using, maintaining, protecting, and disclosing that information.
              </p>

              <h2>1. Information We Collect</h2>
              <p>We collect several types of information from and about users of our Website, including information:</p>
              <ul>
                <li>By which you may be personally identified, such as name, postal address, e-mail address, telephone number, or any other identifier by which you may be contacted online or offline ("personal information").</li>
                <li>That is about you but individually does not identify you, such as your company name, industry, and professional role.</li>
                <li>About your internet connection, the equipment you use to access our Website, and usage details.</li>
              </ul>

              <h2>2. How We Collect Information</h2>
              <p>We collect this information:</p>
              <ul>
                <li>Directly from you when you provide it to us (e.g., filling out forms, requesting consultations).</li>
                <li>Automatically as you navigate through the site. Information collected automatically may include usage details, IP addresses, and information collected through cookies, web beacons, and other tracking technologies.</li>
              </ul>

              <h2>3. Payment Information Handling</h2>
              <p>
                When you make purchases or pay for consulting retainers through our Website, we process your payments through a third-party application, such as Stripe or PayPal. We do not store your credit card information on our servers.
              </p>

              <h2>4. How We Use Your Information</h2>
              <p>We use information that we collect about you or that you provide to us, including any personal information:</p>
              <ul>
                <li>To present our Website and its contents to you.</li>
                <li>To provide you with information, products, or services that you request from us.</li>
                <li>To fulfill our obligations and enforce our rights arising from any contracts entered into between you and us, including for billing and collection.</li>
                <li>To notify you about changes to our Website or any products or services we offer or provide though it.</li>
              </ul>

              <h2>5. Disclosure of Your Information</h2>
              <p>
                We may disclose aggregated information about our users, and information that does not identify any individual, without restriction. We may disclose personal information that we collect or you provide as described in this privacy policy:
              </p>
              <ul>
                <li>To our subsidiaries and affiliates.</li>
                <li>To contractors, service providers, and other third parties we use to support our business.</li>
                <li>To a buyer or other successor in the event of a merger, divestiture, restructuring, reorganization, dissolution, or other sale or transfer of some or all of MOGUL PRESSURE LLC's assets.</li>
                <li>To fulfill the purpose for which you provide it.</li>
              </ul>

              <h2>6. State Privacy Rights (including CCPA)</h2>
              <p>
                Depending on where you reside, you may have specific rights regarding your personal information. For instance, California residents are provided specific privacy rights under the California Consumer Privacy Act (CCPA). These rights may include the right to request access to the personal information we have collected about you, the right to request deletion of your data, and the right to opt-out of the sale of your personal data. MOGUL PRESSURE LLC does not sell your personal information.
              </p>

              <h2>7. Data Security</h2>
              <p>
                We have implemented measures designed to secure your personal information from accidental loss and from unauthorized access, use, alteration, and disclosure. Unfortunately, the transmission of information via the internet is not completely secure. Although we do our best to protect your personal information, we cannot guarantee the security of your personal information transmitted to our Website.
              </p>

              <h2>8. Contact Information</h2>
              <p>
                To ask questions or comment about this privacy policy and our privacy practices, contact us at:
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
