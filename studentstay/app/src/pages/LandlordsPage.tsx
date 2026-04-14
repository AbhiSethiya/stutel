import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Users, TrendingUp, Shield, Check, Phone, Mail, Star } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { toast } from 'sonner';

export function LandlordsPage() {
  const navigate = useNavigate();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Thank you! Our team will contact you within 24 hours.');
  };

  return (
    <div className="min-h-screen bg-[#EFE9E1] pt-24 pb-12">
      <Helmet>
        <title>List Your Property | Stutel Indore for Landlords</title>
        <meta name="description" content="Join Indore's largest student accommodation network. List your property, find verified student tenants, and enjoy secure, hassle-free rentals." />
        <meta property="og:title" content="List Your Property on Stutel Indore" />
        <meta property="og:description" content="Reach thousands of student tenants looking for safe and premium stays." />
      </Helmet>
      <div className="container-custom">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          onClick={() => navigate('/')}
          className="text-wine-900/70 hover:text-wine-900 hover:bg-gold-500/5 mb-8"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Home
        </Button>

        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="font-serif text-4xl md:text-6xl text-wine-900 mb-6">
            List Your Property on <span className="text-gold-400">Stutel</span>
          </h1>
          <p className="text-wine-900/60 text-lg max-w-3xl mx-auto">
            Reach thousands of verified student tenants across Indore. Join our network of trusted landlords 
            and maximize your rental income with zero hassle.
          </p>
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {[
            { 
              icon: Users, 
              title: 'Verified Tenants', 
              description: 'All tenants are verified students with university IDs. No more unreliable tenants.' 
            },
            { 
              icon: TrendingUp, 
              title: 'Higher Occupancy', 
              description: 'Our platform connects you with thousands of students actively looking for accommodation.' 
            },
            { 
              icon: Shield, 
              title: 'Secure Payments', 
              description: 'Receive rent payments on time through our secure payment system. No more chasing tenants.' 
            },
          ].map((benefit, idx) => (
            <div key={idx} className="bg-white/80 rounded-xl p-8 border border-gold-500/10 text-center">
              <benefit.icon className="w-12 h-12 text-gold-400 mx-auto mb-6" />
              <h3 className="text-wine-900 font-medium text-xl mb-4">{benefit.title}</h3>
              <p className="text-wine-900/60">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* How It Works */}
        <div className="mb-20">
          <h2 className="font-serif text-3xl text-wine-900 text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '1', title: 'List Property', description: 'Submit your property details and photos' },
              { step: '2', title: 'Verification', description: 'Our team visits and verifies your property' },
              { step: '3', title: 'Get Bookings', description: 'Receive booking requests from verified students' },
              { step: '4', title: 'Earn Rent', description: 'Receive secure monthly payments on time' },
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="bg-white/80 rounded-xl p-6 border border-gold-500/10 text-center">
                  <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-black font-bold text-lg">{item.step}</span>
                  </div>
                  <h3 className="text-wine-900 font-medium mb-2">{item.title}</h3>
                  <p className="text-wine-900/60 text-sm">{item.description}</p>
                </div>
                {idx < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gold-500/30" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div>
            <h2 className="font-serif text-3xl text-wine-900 mb-8">Why Partner With Us?</h2>
            <div className="space-y-4">
              {[
                'Zero listing fees - pay only when you get bookings',
                'Professional photography and listing optimization',
                'Dedicated account manager for premium listings',
                'Legal agreement templates and documentation support',
                '24/7 landlord support helpline',
                'Regular property maintenance reminders',
                'Tenant screening and background verification',
                'Rent guarantee options available',
              ].map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-gold-400 flex-shrink-0" />
                  <span className="text-wine-900/80">{feature}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white/80 rounded-xl p-8 border border-gold-500/10">
            <h3 className="text-2xl font-medium text-wine-900 mb-6">List Your Property</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-wine-900/70 text-sm mb-2 block">Full Name</label>
                  <Input 
                    placeholder="Your name" 
                    className="bg-gold-500/5 border-gold-500/10 text-wine-900"
                    required
                  />
                </div>
                <div>
                  <label className="text-wine-900/70 text-sm mb-2 block">Phone</label>
                  <Input 
                    placeholder="+91 98765 43210" 
                    className="bg-gold-500/5 border-gold-500/10 text-wine-900"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="text-wine-900/70 text-sm mb-2 block">Email</label>
                <Input 
                  type="email"
                  placeholder="your@email.com" 
                  className="bg-gold-500/5 border-gold-500/10 text-wine-900"
                  required
                />
              </div>
              <div>
                <label className="text-wine-900/70 text-sm mb-2 block">Property Location</label>
                <Input 
                  placeholder="City, Area" 
                  className="bg-gold-500/5 border-gold-500/10 text-wine-900"
                  required
                />
              </div>
              <div>
                <label className="text-wine-900/70 text-sm mb-2 block">Property Type</label>
                <select className="w-full h-10 px-3 bg-gold-500/5 border border-gold-500/10 rounded-md text-wine-900">
                  <option value="" className="bg-white/80">Select type</option>
                  <option value="single" className="bg-white/80">Single Room</option>
                  <option value="shared" className="bg-white/80">Shared Room</option>
                  <option value="hostel" className="bg-white/80">Hostel/PG</option>
                  <option value="apartment" className="bg-white/80">Apartment</option>
                </select>
              </div>
              <Button 
                type="submit"
                className="w-full bg-gold-500 hover:bg-gold-600 text-wine-100 font-medium h-12"
              >
                Submit Property
              </Button>
            </form>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-20">
          <h2 className="font-serif text-3xl text-wine-900 text-center mb-12">What Landlords Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                name: 'Rajesh Kumar', 
                location: 'Delhi',
                text: 'Since listing on Stutel, my occupancy rate has increased by 80%. The tenant verification process gives me peace of mind.',
                rating: 5
              },
              { 
                name: 'Priya Sharma', 
                location: 'Bangalore',
                text: 'The platform is easy to use and the support team is always helpful. I receive my rent on time every month.',
                rating: 5
              },
              { 
                name: 'Arun Nair', 
                location: 'Mumbai',
                text: 'Professional service and quality tenants. Stutel has transformed how I manage my student rentals.',
                rating: 5
              },
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white/80 rounded-xl p-6 border border-gold-500/10">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold-500 text-gold-500" />
                  ))}
                </div>
                <p className="text-wine-900/70 mb-4">"{testimonial.text}"</p>
                <div>
                  <p className="text-wine-900 font-medium">{testimonial.name}</p>
                  <p className="text-wine-900/60 text-sm">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="bg-gradient-to-r from-gold-500/10 to-gold-600/10 rounded-xl p-8 text-center border border-gold-500/20">
          <h3 className="text-2xl font-medium text-wine-900 mb-4">Have Questions?</h3>
          <p className="text-wine-900/60 mb-6">
            Our landlord support team is here to help you get started.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:+9118001234567" 
              className="inline-flex items-center gap-2 px-6 py-3 bg-gold-500 hover:bg-gold-600 text-wine-100 font-medium rounded-lg"
            >
              <Phone className="w-5 h-5" />
              Call Us
            </a>
            <a 
              href="mailto:landlords@Stutel.in" 
              className="inline-flex items-center gap-2 px-6 py-3 border border-gold-500/20 text-wine-900 hover:bg-gold-500/10 rounded-lg"
            >
              <Mail className="w-5 h-5" />
              Email Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
