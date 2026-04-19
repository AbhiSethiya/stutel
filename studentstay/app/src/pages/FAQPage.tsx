import { useNavigate } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { generateFAQSchema } from '../lib/seo-utils';
import { useState } from 'react';
import { ArrowLeft, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';
import { Button } from '../components/ui/button';


const faqs = [
  {
    category: 'General',
    questions: [
      {
        q: 'What is Stutel Indore?',
        a: 'Stutel Indore is Indore\'s leading student accommodation platform. We connect students with verified, safe, and affordable housing options near major universities across 15+ cities in Indore.'
      },
      {
        q: 'Which cities do you operate in?',
        a: 'We currently operate in Delhi NCR, Mumbai, Bangalore, Pune, Chennai, Hyderabad, Kolkata, Jaipur, Ahmedabad, Chandigarh, Lucknow, Indore, Kochi, Goa, and Manipal. We\'re constantly expanding to new cities!'
      },
      {
        q: 'Is Stutel Indore free to use?',
        a: 'Yes! It\'s completely free for students to search, view, and inquire about properties. We charge a small service fee only when you successfully book through our platform.'
      },
    ]
  },
  {
    category: 'Booking & Payments',
    questions: [
      {
        q: 'How do I book a room?',
        a: 'Simply browse our listings, select a property you like, and click "Book Now". You\'ll need to fill in your details, select your move-in date, and pay the security deposit to confirm your booking.'
      },
      {
        q: 'What payment methods do you accept?',
        a: 'We accept all major payment methods including UPI (Google Pay, PhonePe, Paytm), credit/debit cards, net banking, and wallet payments. All transactions are secure and encrypted.'
      },
      {
        q: 'What is the security deposit?',
        a: 'The security deposit is typically 1-2 months\' rent, which is refundable at the end of your stay, subject to the terms of your rental agreement and the condition of the property.'
      },
      {
        q: 'Can I cancel my booking?',
        a: 'Yes, you can cancel your booking. Our cancellation policy varies by property, but generally, cancellations made 30 days before move-in receive a full refund of the security deposit.'
      },
    ]
  },
  {
    category: 'Properties & Amenities',
    questions: [
      {
        q: 'Are all properties verified?',
        a: 'Yes! Every property on our platform undergoes a thorough verification process. Our team personally visits and inspects each property to ensure it meets our quality and safety standards.'
      },
      {
        q: 'What amenities are typically included?',
        a: 'Most properties include WiFi, furnished rooms, washing machine, kitchen facilities, and security. Premium properties may also offer AC, gym, swimming pool, and housekeeping services.'
      },
      {
        q: 'Can I visit the property before booking?',
        a: 'Absolutely! We encourage all students to visit properties before booking. You can schedule a viewing through our platform, or request a virtual tour if you\'re unable to visit in person.'
      },
    ]
  },
  {
    category: 'For Landlords',
    questions: [
      {
        q: 'How can I list my property?',
        a: 'Click on "For Landlords" in the footer or contact us directly. Our team will guide you through the listing process, including property verification and onboarding.'
      },
      {
        q: 'What are the charges for landlords?',
        a: 'We charge a small commission only when your property gets booked. There are no upfront listing fees. Contact us for detailed pricing information.'
      },
      {
        q: 'How do you verify tenants?',
        a: 'We verify all student tenants through their university ID and government-issued ID. We also collect references to ensure responsible tenants for your property.'
      },
    ]
  },
  {
    category: 'Support',
    questions: [
      {
        q: 'How can I contact support?',
        a: 'You can reach our support team through the Contact page, email us at hello@stutel.vercel.app, or call our toll-free number 1800-123-4567. We\'re available 7 days a week from 8 AM to 10 PM.'
      },
      {
        q: 'What if I face issues after moving in?',
        a: 'We\'re here to help! Contact our support team and we\'ll work with the landlord to resolve any issues promptly. For emergencies, we have a dedicated helpline available 24/7.'
      },
    ]
  },
];

export function FAQPage() {
  const navigate = useNavigate();
  const [openCategory, setOpenCategory] = useState<string | null>('General');
  const [openQuestions, setOpenQuestions] = useState<Set<string>>(new Set());

  const toggleQuestion = (q: string) => {
    const newOpen = new Set(openQuestions);
    if (newOpen.has(q)) {
      newOpen.delete(q);
    } else {
      newOpen.add(q);
    }
    setOpenQuestions(newOpen);
  };

  return (
    <div className="min-h-screen bg-[#EFE9E1] pt-24 pb-12">
      <SEO 
        title="Frequently Asked Questions | Stutel Help Center"
        description="Find answers to common questions about booking, payments, and living in Stutel student accommodation in Indore."
        keywords="FAQ student housing, Indore PG help, booking student rooms Indore, Stutel Indore help"
        structuredData={generateFAQSchema(
          faqs.flatMap(cat => cat.questions.map(q => ({
            question: q.q,
            answer: q.a
          })))
        )}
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
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl md:text-5xl text-wine-900 mb-4">
            Frequently Asked <span className="text-gold-400">Questions</span>
          </h1>
          <p className="text-wine-900/60 text-lg">
            Got questions? We've got answers. If you can't find what you're looking for, feel free to contact us.
          </p>
        </div>

        {/* FAQ Categories */}
        <div className="space-y-6">
          {faqs.map((category) => (
            <div key={category.category} className="bg-white/80 rounded-xl border border-gold-500/10 overflow-hidden">
              {/* Category Header */}
              <button
                onClick={() => setOpenCategory(openCategory === category.category ? null : category.category)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gold-500/5 transition-colors"
              >
                <h2 className="text-xl font-medium text-wine-900">{category.category}</h2>
                {openCategory === category.category ? (
                  <ChevronUp className="w-5 h-5 text-gold-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-wine-900/60" />
                )}
              </button>

              {/* Questions */}
              {openCategory === category.category && (
                <div className="border-t border-gold-500/10">
                  {category.questions.map((qa, idx) => (
                    <div key={idx} className="border-b border-gold-500/10 last:border-b-0">
                      <button
                        onClick={() => toggleQuestion(qa.q)}
                        className="w-full flex items-center justify-between p-5 text-left hover:bg-gold-500/5 transition-colors"
                      >
                        <span className="text-wine-900/90 pr-4">{qa.q}</span>
                        {openQuestions.has(qa.q) ? (
                          <ChevronUp className="w-5 h-5 text-gold-400 flex-shrink-0" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-wine-900/40 flex-shrink-0" />
                        )}
                      </button>
                      {openQuestions.has(qa.q) && (
                        <div className="px-5 pb-5">
                          <p className="text-wine-900/70 leading-relaxed">{qa.a}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-12 bg-gradient-to-r from-gold-500/10 to-gold-600/10 rounded-xl p-8 text-center border border-gold-500/20">
          <MessageCircle className="w-12 h-12 text-gold-400 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-wine-900 mb-2">Still have questions?</h3>
          <p className="text-wine-900/60 mb-6">
            Can't find the answer you're looking for? Our support team is here to help.
          </p>
          <Button 
            onClick={() => navigate('/contact')}
            className="bg-gold-500 hover:bg-gold-600 text-wine-100 font-medium"
          >
            Contact Support
          </Button>
        </div>
      </div>
    </div>
  );
}
