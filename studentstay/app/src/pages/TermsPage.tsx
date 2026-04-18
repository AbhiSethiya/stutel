import { useNavigate } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';

export function TermsPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#EFE9E1] pt-24 pb-12">
      <SEO 
        title="Terms of Service | Stutel Indore Student Housing"
        description="Read our terms of service. Understand the rules and regulations for using Stutel's student accommodation platform in Indore."
        keywords="terms of service, legal, student housing rules"
      />
      <div className="container-custom max-w-4xl">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          onClick={() => navigate('/')}
          className="text-wine-900/70 hover:text-wine-900 hover:bg-gold-500/5 mb-8"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Home
        </Button>

        {/* Header */}
        <div className="mb-12">
          <h1 className="font-serif text-4xl md:text-5xl text-wine-900 mb-4">
            Terms of <span className="text-gold-400">Service</span>
          </h1>
          <p className="text-wine-900/60">
            Last updated: March 2024
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-invert max-w-none">
          <div className="bg-white/80 rounded-xl p-8 border border-gold-500/10 space-y-8">
            <section>
              <h2 className="text-2xl font-medium text-wine-900 mb-4">1. Acceptance of Terms</h2>
              <p className="text-wine-900/70 leading-relaxed">
                By accessing or using Stutel Indore's website and services, you agree to be bound by these 
                Terms of Service. If you do not agree to these terms, please do not use our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium text-wine-900 mb-4">2. Definitions</h2>
              <ul className="list-disc list-inside text-wine-900/70 space-y-2">
                <li><strong>"Platform"</strong> refers to the Stutel Indore website and mobile applications.</li>
                <li><strong>"User"</strong> refers to any person who accesses or uses the Platform.</li>
                <li><strong>"Student"</strong> refers to a User seeking accommodation through the Platform.</li>
                <li><strong>"Landlord"</strong> refers to a property owner or manager listing accommodation on the Platform.</li>
                <li><strong>"Booking"</strong> refers to a confirmed reservation of accommodation through the Platform.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-medium text-wine-900 mb-4">3. Eligibility</h2>
              <p className="text-wine-900/70 leading-relaxed">
                To use our services, you must:
              </p>
              <ul className="list-disc list-inside text-wine-900/70 space-y-2 mt-4">
                <li>Be at least 18 years of age</li>
                <li>Be a student at a recognized educational institution (for student users)</li>
                <li>Have the legal capacity to enter into binding contracts</li>
                <li>Provide accurate and truthful information during registration</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-medium text-wine-900 mb-4">4. Account Registration</h2>
              <p className="text-wine-900/70 leading-relaxed">
                When you create an account with us, you must provide accurate, complete, and current information. 
                You are responsible for maintaining the confidentiality of your account credentials and for all 
                activities that occur under your account.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium text-wine-900 mb-4">5. Booking and Payments</h2>
              <p className="text-wine-900/70 leading-relaxed mb-4">
                <strong>For Students:</strong>
              </p>
              <ul className="list-disc list-inside text-wine-900/70 space-y-2">
                <li>All bookings are subject to availability and landlord approval</li>
                <li>A security deposit is required to confirm your booking</li>
                <li>Rent payments must be made on time as per the rental agreement</li>
                <li>Cancellation policies vary by property and are clearly stated</li>
              </ul>
              <p className="text-wine-900/70 leading-relaxed mb-4 mt-4">
                <strong>For Landlords:</strong>
              </p>
              <ul className="list-disc list-inside text-wine-900/70 space-y-2">
                <li>All property listings must be accurate and up-to-date</li>
                <li>Properties must meet our quality and safety standards</li>
                <li>Commission fees are payable as per the agreed terms</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-medium text-wine-900 mb-4">6. Prohibited Activities</h2>
              <p className="text-wine-900/70 leading-relaxed mb-4">
                Users are prohibited from:
              </p>
              <ul className="list-disc list-inside text-wine-900/70 space-y-2">
                <li>Providing false or misleading information</li>
                <li>Using the platform for illegal activities</li>
                <li>Discriminating against other users</li>
                <li>Attempting to bypass our payment system</li>
                <li>Posting inappropriate or offensive content</li>
                <li>Interfering with the platform's security features</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-medium text-wine-900 mb-4">7. Property Listings</h2>
              <p className="text-wine-900/70 leading-relaxed">
                Landlords are responsible for ensuring that all property information, including photos, descriptions, 
                and pricing, is accurate and not misleading. Stutel Indore reserves the right to remove any 
                listing that violates our policies or misleads users.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium text-wine-900 mb-4">8. Liability</h2>
              <p className="text-wine-900/70 leading-relaxed">
                Stutel Indore acts as an intermediary between students and landlords. While we verify properties 
                and users to the best of our ability, we are not responsible for:
              </p>
              <ul className="list-disc list-inside text-wine-900/70 space-y-2 mt-4">
                <li>The condition or quality of listed properties</li>
                <li>Disputes between students and landlords</li>
                <li>Loss or damage to personal property</li>
                <li>Any injuries occurring at listed properties</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-medium text-wine-900 mb-4">9. Termination</h2>
              <p className="text-wine-900/70 leading-relaxed">
                We reserve the right to suspend or terminate your account at any time for violations of these terms 
                or for any other reason at our discretion. Upon termination, your right to use the platform will 
                immediately cease.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium text-wine-900 mb-4">10. Governing Law</h2>
              <p className="text-wine-900/70 leading-relaxed">
                These Terms shall be governed by and construed in accordance with the laws of Indore. Any disputes 
                arising under these terms shall be subject to the exclusive jurisdiction of the courts in New Delhi.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium text-wine-900 mb-4">11. Changes to Terms</h2>
              <p className="text-wine-900/70 leading-relaxed">
                We may modify these Terms at any time. We will notify users of significant changes via email or 
                through the platform. Continued use of the platform after changes constitutes acceptance of the 
                new terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium text-wine-900 mb-4">12. Contact Information</h2>
              <p className="text-wine-900/70 leading-relaxed">
                For questions about these Terms of Service, please contact us:
              </p>
              <div className="mt-4 text-wine-900/70">
                <p>Email: legal@Stutel.in</p>
                <p>Address: Sector 62, Noida, Uttar Pradesh 201309, Indore</p>
                <p>Phone: +91 1800-123-4567</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
