import { Star, Shield, MessageCircle, Phone, Mail, Clock, Check, Award } from 'lucide-react';
import { type Owner } from '../data/properties';
import { Button } from './ui/button';
import { toast } from 'sonner';

interface OwnerCardProps {
  owner: Owner;
}

export function OwnerCard({ owner }: OwnerCardProps) {
  const handleContact = (type: 'message' | 'phone' | 'email') => {
    switch (type) {
      case 'message':
        toast.info('Messaging feature coming soon!');
        break;
      case 'phone':
        window.location.href = `tel:${owner.phone}`;
        break;
      case 'email':
        window.location.href = `mailto:${owner.email}`;
        break;
    }
  };

  return (
    <div className="bg-white/80 rounded-xl p-6 border border-gold-500/10">
      <h2 className="text-xl font-serif text-wine-900 mb-6">Meet your host</h2>
      
      <div className="flex flex-col md:flex-row gap-6">
        {/* Owner Profile */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <img 
              src={owner.avatar} 
              alt={owner.name}
              className="w-20 h-20 rounded-full object-cover"
            />
            {owner.verified && (
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                <Check className="w-4 h-4 text-wine-900" />
              </div>
            )}
          </div>
          <div>
            <h3 className="text-wine-900 font-medium text-lg">{owner.name}</h3>
            <div className="flex items-center gap-2 text-wine-900/60 text-sm">
              <Award className="w-4 h-4" />
              <span>Superhost</span>
            </div>
            <div className="flex items-center gap-1 mt-1">
              <Star className="w-4 h-4 fill-gold-500 text-gold-500" />
              <span className="text-wine-900">{owner.rating}</span>
              <span className="text-wine-900/60">({owner.reviews} reviews)</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 bg-gold-500/5 rounded-lg">
            <p className="text-xl font-serif text-wine-900">{owner.totalListings}</p>
            <p className="text-wine-900/60 text-sm">Listings</p>
          </div>
          <div className="text-center p-3 bg-gold-500/5 rounded-lg">
            <p className="text-xl font-serif text-wine-900">{owner.memberSince}</p>
            <p className="text-wine-900/60 text-sm">Member Since</p>
          </div>
          <div className="text-center p-3 bg-gold-500/5 rounded-lg">
            <div className="flex items-center justify-center gap-1">
              <Clock className="w-5 h-5 text-gold-400" />
            </div>
            <p className="text-wine-900/60 text-sm">{owner.responseTime}</p>
          </div>
          <div className="text-center p-3 bg-gold-500/5 rounded-lg">
            <div className="flex items-center justify-center">
              {owner.verified ? (
                <Shield className="w-5 h-5 text-green-400" />
              ) : (
                <span className="text-wine-900/40">-</span>
              )}
            </div>
            <p className="text-wine-900/60 text-sm">{owner.verified ? 'Verified' : 'Not Verified'}</p>
          </div>
        </div>
      </div>

      {/* Contact Buttons */}
      <div className="flex flex-wrap gap-3 mt-6">
        <Button 
          variant="outline" 
          onClick={() => handleContact('message')}
          className="border-gold-500/20 text-wine-900 hover:bg-gold-500/10"
        >
          <MessageCircle className="w-4 h-4 mr-2" />
          Message
        </Button>
        <Button 
          variant="outline" 
          onClick={() => handleContact('phone')}
          className="border-gold-500/20 text-wine-900 hover:bg-gold-500/10"
        >
          <Phone className="w-4 h-4 mr-2" />
          Call
        </Button>
        <Button 
          variant="outline" 
          onClick={() => handleContact('email')}
          className="border-gold-500/20 text-wine-900 hover:bg-gold-500/10"
        >
          <Mail className="w-4 h-4 mr-2" />
          Email
        </Button>
      </div>
    </div>
  );
}
