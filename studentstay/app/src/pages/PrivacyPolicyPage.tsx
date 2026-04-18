import { useNavigate } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';

export function PrivacyPolicyPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#EFE9E1] pt-24 pb-12">
      <SEO 
        title="Privacy Policy | Stutel Indore Student Housing"
        description="Read Stutel's privacy policy. We are committed to protecting your personal data and ensuring a safe browsing experience for students in Indore."
        keywords="privacy policy, data protection, student housing privacy"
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
            Privacy <span className="text-gold-400">Policy</span>
          </h1>
          <p className="text-wine-900/60">
            Last updated: March 2024
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-invert max-w-none">
          <div className="bg-white/80 rounded-xl p-8 border border-gold-500/10 space-y-8">
            <section>
              <h2 className="text-2xl font-medium text-wine-900 mb-4">1. Introduction</h2>
              <p className="text-wine-900/70 leading-relaxed">
                Welcome to Stutel Indore. We respect your privacy and are committed to protecting your personal data. 
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use 
                our website and services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium text-wine-900 mb-4">2. Information We Collect</h2>
              <p className="text-wine-900/70 leading-relaxed mb-4">
                We collect the following types of information:
              </p>
              <ul className="list-disc list-inside text-wine-900/70 space-y-2">
                <li><strong>Personal Information:</strong> Name, email address, phone number, date of birth, and government ID details.</li>
                <li><strong>Academic Information:</strong> University name, course details, and student ID.</li>
                <li><strong>Payment Information:</strong> UPI ID, bank account details, and transaction history.</li>
                <li><strong>Usage Data:</strong> IP address, browser type, pages visited, and time spent on our platform.</li>
                <li><strong>Property Information:</strong> For landlords, property details, address, and ownership documents.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-medium text-wine-900 mb-4">3. How We Use Your Information</h2>
              <p className="text-wine-900/70 leading-relaxed mb-4">
                We use your information for the following purposes:
              </p>
              <ul className="list-disc list-inside text-wine-900/70 space-y-2">
                <li>To provide and maintain our services</li>
                <li>To process your bookings and payments</li>
                <li>To verify your identity and student status</li>
                <li>To communicate with you about your bookings and inquiries</li>
                <li>To improve our platform and user experience</li>
                <li>To comply with legal obligations</li>
                <li>To prevent fraud and ensure platform security</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-medium text-wine-900 mb-4">4. Information Sharing</h2>
              <p className="text-wine-900/70 leading-relaxed">
                We do not sell your personal information. We may share your information with:
              </p>
              <ul className="list-disc list-inside text-wine-900/70 space-y-2 mt-4">
                <li><strong>Property Owners/Landlords:</strong> When you book a property, we share necessary details with the landlord.</li>
                <li><strong>Service Providers:</strong> Payment processors, verification services, and customer support tools.</li>
                <li><strong>Legal Authorities:</strong> When required by law or to protect our rights.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-medium text-wine-900 mb-4">5. Data Security</h2>
              <p className="text-wine-900/70 leading-relaxed">
                We implement appropriate technical and organizational measures to protect your personal data against 
                unauthorized access, alteration, disclosure, or destruction. This includes encryption, secure servers, 
                and regular security assessments.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium text-wine-900 mb-4">6. Your Rights</h2>
              <p className="text-wine-900/70 leading-relaxed mb-4">
                Under Indore data protection laws, you have the following rights:
              </p>
              <ul className="list-disc list-inside text-wine-900/70 space-y-2">
                <li>Right to access your personal data</li>
                <li>Right to correct inaccurate information</li>
                <li>Right to request deletion of your data</li>
                <li>Right to withdraw consent</li>
                <li>Right to data portability</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-medium text-wine-900 mb-4">7. Cookies</h2>
              <p className="text-wine-900/70 leading-relaxed">
                We use cookies and similar tracking technologies to enhance your browsing experience, analyze site traffic, 
                and understand where our visitors come from. You can control cookies through your browser settings.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium text-wine-900 mb-4">8. Changes to This Policy</h2>
              <p className="text-wine-900/70 leading-relaxed">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the 
                new policy on this page and updating the "Last updated" date.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium text-wine-900 mb-4">9. Contact Us</h2>
              <p className="text-wine-900/70 leading-relaxed">
                If you have any questions about this Privacy Policy, please contact us at:
              </p>
              <div className="mt-4 text-wine-900/70">
                <p>Email: privacy@Stutel.in</p>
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
