import { SEO } from "@/components/seo";

export default function CookiePolicy() {
  return (
    <>
      <SEO 
        title="Cookie Policy" 
        description="Cookie Policy for MOGUL PRESSURE LLC."
      />
      <div className="bg-muted min-h-screen py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="bg-white p-8 md:p-12 rounded-xl shadow-sm border border-border">
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Cookie Policy</h1>
            <p className="text-muted-foreground mb-8">Last Updated: June 2025</p>
            
            <div className="prose prose-lg max-w-none text-muted-foreground prose-headings:text-foreground prose-headings:font-serif prose-headings:font-bold">
              <p>
                This Cookie Policy explains how MOGUL PRESSURE LLC uses cookies and similar technologies to recognize you when you visit our website. It explains what these technologies are and why we use them, as well as your rights to control our use of them.
              </p>

              <h2>What are cookies?</h2>
              <p>
                Cookies are small data files that are placed on your computer or mobile device when you visit a website. Cookies are widely used by website owners in order to make their websites work, or to work more efficiently, as well as to provide reporting information.
              </p>

              <h2>Types of Cookies We Use</h2>
              
              <h3>1. Essential Cookies</h3>
              <p>
                These cookies are strictly necessary to provide you with services available through our website and to use some of its features. Because these cookies are strictly necessary to deliver the website, you cannot refuse them without impacting how our site functions. You can block or delete them by changing your browser settings.
              </p>

              <h3>2. Analytics and Performance Cookies</h3>
              <p>
                These cookies collect information that is used either in aggregate form to help us understand how our website is being used or how effective our marketing campaigns are, or to help us customize our website for you. We use this data to improve the user experience and optimize our content delivery.
              </p>

              <h3>3. Marketing and Targeting Cookies</h3>
              <p>
                These cookies are used to make advertising messages more relevant to you. They perform functions like preventing the same ad from continuously reappearing, ensuring that ads are properly displayed, and in some cases selecting advertisements that are based on your interests.
              </p>

              <h2>Cookie Preferences Notice</h2>
              <p>
                You have the right to decide whether to accept or reject cookies. You can set or amend your web browser controls to accept or refuse cookies. If you choose to reject cookies, you may still use our website though your access to some functionality and areas of our website may be restricted.
              </p>

              <h2>Contact Us</h2>
              <p>
                If you have any questions about our use of cookies, please email us at info@mogulpressure.com.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
