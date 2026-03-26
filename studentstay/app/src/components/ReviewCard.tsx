import { Star, ThumbsUp } from 'lucide-react';
import { type Review } from '../data/properties';
import { useState } from 'react';
import { toast } from 'sonner';

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  const [helpfulCount, setHelpfulCount] = useState(review.helpful);
  const [hasVoted, setHasVoted] = useState(false);

  const handleHelpful = () => {
    if (hasVoted) {
      setHelpfulCount(helpfulCount - 1);
      setHasVoted(false);
    } else {
      setHelpfulCount(helpfulCount + 1);
      setHasVoted(true);
      toast.success('Thanks for your feedback!');
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  return (
    <div className="bg-white/80 rounded-xl p-6 border border-gold-500/10">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <img 
            src={review.avatar} 
            alt={review.author}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <h4 className="text-wine-900 font-medium">{review.author}</h4>
            <p className="text-wine-900/60 text-sm">{formatDate(review.date)}</p>
          </div>
        </div>
        <div className="flex items-center gap-1 bg-gold-500/10 px-3 py-1 rounded-full">
          <Star className="w-4 h-4 fill-gold-500 text-gold-500" />
          <span className="text-gold-400 font-medium">{review.rating}</span>
        </div>
      </div>
      
      <p className="text-wine-900/70 leading-relaxed mb-4">{review.comment}</p>
      
      <button
        onClick={handleHelpful}
        className={`flex items-center gap-2 text-sm transition-colors ${
          hasVoted ? 'text-gold-400' : 'text-wine-900/40 hover:text-wine-900/60'
        }`}
      >
        <ThumbsUp className={`w-4 h-4 ${hasVoted ? 'fill-gold-400' : ''}`} />
        Helpful ({helpfulCount})
      </button>
    </div>
  );
}
