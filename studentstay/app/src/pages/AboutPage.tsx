import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Building2, Users, MapPin, Award, Heart, Shield, Star } from 'lucide-react';
import { Button } from '../components/ui/button';

export function AboutPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#EFE9E1] pt-24 pb-12">
      <Helmet>
        <title>About Stutel | Our Vision for Student Living in Indore</title>
        <meta name="description" content="Learn about Stutel's mission to revolutionize student accommodation in Indore. We provide safe, premium, and affordable living spaces for students." />
        <meta property="og:title" content="About Stutel | Premium Student Stays" />
        <meta property="og:description" content="Our story, mission, and commitment to students in Indore." />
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

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-serif text-4xl md:text-6xl text-wine-900 mb-6">
            About <span className="text-gold-400">Stutel Indore</span>
          </h1>
          <p className="text-wine-900/60 text-lg max-w-3xl mx-auto">
            We're on a mission to make student accommodation accessible, affordable, and stress-free 
            for every student across Indore.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div>
            <img 
              src="/images/students-happy.jpg" 
              alt="Students at Stutel"
              className="w-full h-96 object-cover rounded-2xl"
            />
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="font-serif text-3xl text-wine-900 mb-6">Our Story</h2>
            <p className="text-wine-900/70 mb-4 leading-relaxed">
              Stutel Indore was founded in 2024 by a group of former students who experienced 
              firsthand the struggles of finding safe, affordable accommodation near universities. 
              We remember the countless hours spent searching, the uncertainty of dealing with unknown 
              landlords, and the stress of moving to a new city alone.
            </p>
            <p className="text-wine-900/70 mb-4 leading-relaxed">
              What started as a small platform connecting students with verified landlords in Delhi 
              has now grown into Indore's largest student accommodation network, spanning 15+ cities 
              and serving thousands of students every year.
            </p>
            <p className="text-wine-900/70 leading-relaxed">
              Today, we're proud to be the trusted choice for students at IITs, NITs, DU, and 
              hundreds of other institutions across the country.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {[
            { value: '5000+', label: 'Rooms Listed', icon: Building2 },
            { value: '15+', label: 'Cities Covered', icon: MapPin },
            { value: '50,000+', label: 'Happy Students', icon: Users },
            { value: '98%', label: 'Satisfaction Rate', icon: Star },
          ].map((stat, idx) => (
            <div key={idx} className="bg-white/80 rounded-xl p-6 text-center border border-gold-500/10">
              <stat.icon className="w-8 h-8 text-gold-400 mx-auto mb-4" />
              <p className="text-3xl font-serif text-wine-900 mb-2">{stat.value}</p>
              <p className="text-wine-900/60">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="bg-white/80 rounded-xl p-8 border border-gold-500/10">
            <Heart className="w-12 h-12 text-gold-400 mb-6" />
            <h3 className="font-serif text-2xl text-wine-900 mb-4">Our Mission</h3>
            <p className="text-wine-900/70 leading-relaxed">
              To provide every Indore student with a safe, comfortable, and affordable place to call 
              home during their academic journey. We believe that great accommodation is the foundation 
              of academic success.
            </p>
          </div>
          <div className="bg-white/80 rounded-xl p-8 border border-gold-500/10">
            <Award className="w-12 h-12 text-gold-400 mb-6" />
            <h3 className="font-serif text-2xl text-wine-900 mb-4">Our Vision</h3>
            <p className="text-wine-900/70 leading-relaxed">
              To become Indore's most trusted student accommodation platform, serving every university 
              town and city, making the transition to student life seamless for millions of young Indians.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h2 className="font-serif text-3xl text-wine-900 text-center mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                icon: Shield, 
                title: 'Trust & Safety', 
                description: 'Every property is verified, and every landlord is vetted. Your safety is our priority.' 
              },
              { 
                icon: Users, 
                title: 'Student First', 
                description: 'We understand student needs because we were students too. Everything we do is designed around you.' 
              },
              { 
                icon: Star, 
                title: 'Quality Assured', 
                description: 'We maintain high standards for all listed properties. Only the best for our students.' 
              },
            ].map((value, idx) => (
              <div key={idx} className="bg-white/80 rounded-xl p-6 border border-gold-500/10 text-center">
                <value.icon className="w-10 h-10 text-gold-400 mx-auto mb-4" />
                <h3 className="text-wine-900 font-medium text-lg mb-3">{value.title}</h3>
                <p className="text-wine-900/60">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-20">
          <h2 className="font-serif text-3xl text-wine-900 text-center mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { name: 'Rohan Sharma', role: 'Founder & CEO', image: '/images/owners/owner1.jpg' },
              { name: 'Ananya Patel', role: 'Co-Founder & COO', image: '/images/owners/owner3.jpg' },
              { name: 'Vikram Singh', role: 'Head of Operations', image: '/images/owners/owner4.jpg' },
              { name: 'Deepika Reddy', role: 'Head of Marketing', image: '/images/owners/owner5.jpg' },
            ].map((member, idx) => (
              <div key={idx} className="text-center">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-32 h-32 rounded-full object-cover mx-auto mb-4 border-2 border-gold-500/30"
                />
                <h3 className="text-wine-900 font-medium">{member.name}</h3>
                <p className="text-wine-900/60 text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-gold-500/20 to-gold-600/20 rounded-2xl p-12 text-center border border-gold-500/30">
          <h2 className="font-serif text-3xl text-wine-900 mb-4">Ready to Find Your Home?</h2>
          <p className="text-wine-900/70 mb-8 max-w-xl mx-auto">
            Join thousands of students who have found their perfect accommodation through Stutel Indore.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => navigate('/properties')}
              className="bg-gold-500 hover:bg-gold-600 text-wine-100 font-medium px-8 h-12"
            >
              Browse Properties
            </Button>
            <Button 
              onClick={() => navigate('/contact')}
              variant="outline"
              className="border-gold-500/20 text-wine-900 hover:bg-gold-500/10 px-8 h-12"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
