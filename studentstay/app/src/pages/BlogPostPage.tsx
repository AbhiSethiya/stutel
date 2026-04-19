import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { newsConfig, type NewsArticle } from '../config';
import { SEO } from '../components/SEO';
import { generateBlogPostingSchema } from '../lib/seo-utils';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ArrowLeft, Calendar, Clock, Share2, Facebook, Twitter, Mail, Bookmark, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';

export function BlogPostPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [article, setArticle] = useState<NewsArticle | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const found = newsConfig.articles.find(a => a.id === Number(id));
    if (found) {
      setArticle(found);
    } else {
      navigate('/blog');
    }
  }, [id, navigate]);

  if (!article) return null;

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const text = `Check out this article: ${article.title}`;
    
    if (platform === 'copy') {
      navigator.clipboard.writeText(url);
      toast.success('Link copied to clipboard');
      return;
    }
    
    const links: Record<string, string> = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      twitter: `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
      mail: `mailto:?subject=${article.title}&body=${text}%20${url}`
    };
    
    window.open(links[platform], '_blank');
  };

  const relatedArticles = newsConfig.articles
    .filter(a => a.id !== article.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-[#EFE9E1] pt-24 pb-20">
      <SEO 
        title={article.title}
        description={article.excerpt}
        ogImage={article.image}
        ogType="article"
        keywords={`${article.title}, ${article.category}, student life Indore, Stutel blog`}
        structuredData={generateBlogPostingSchema({
          headline: article.title,
          description: article.excerpt,
          image: article.image,
          datePublished: article.date,
          authorName: 'Stutel Team',
          publisherName: 'Stutel Indore',
          publisherLogo: 'https://stutel.vercel.app/logo.png'
        })}
      />
      <div className="container-custom">
        {/* Navigation & Breadcrumb */}
        <div className="flex items-center gap-4 mb-8 text-sm">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/blog')}
            className="text-wine-900/60 hover:text-wine-900 -ml-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Articles
          </Button>
          <span className="text-wine-900/20">/</span>
          <span className="text-wine-900/40">{article.category}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Content */}
          <article className="lg:col-span-8">
            <Badge className="bg-gold-500/10 text-gold-400 border-none mb-6 px-4 py-1 text-sm font-medium">
              {article.category}
            </Badge>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-wine-900 mb-8 leading-[1.1]">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 mb-12 py-6 border-y border-gold-500/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center text-gold-500 font-bold">
                  S
                </div>
                <div>
                  <p className="text-wine-900 font-semibold text-sm">Stutel Team</p>
                  <p className="text-wine-900/40 text-[10px] uppercase tracking-wider font-bold">Editorial Staff</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-wine-900/40 text-sm">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  {article.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  5 min read
                </span>
              </div>
            </div>

            {/* Featured Image */}
            <div className="aspect-[21/9] rounded-3xl overflow-hidden mb-12 shadow-2xl shadow-wine-900/5">
              <img 
                src={article.image} 
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Article Content */}
            <div className="prose prose-lg max-w-none prose-serif prose-headings:text-wine-900 prose-p:text-wine-900/70 prose-strong:text-wine-900 prose-li:text-wine-900/70">
              <div className="whitespace-pre-wrap text-lg leading-relaxed">
                {article.content}
              </div>
            </div>

            {/* Tags/Keywords (Mock) */}
            <div className="mt-16 flex flex-wrap gap-2">
              <span className="text-wine-900 font-semibold mr-2">Tags:</span>
              {['Indore', 'Student Life', 'Accommodation', article.category].map(tag => (
                <Badge key={tag} variant="outline" className="border-gold-500/20 text-wine-900/60 hover:bg-gold-500/5">
                  #{tag.toLowerCase().replace(' ', '')}
                </Badge>
              ))}
            </div>

            {/* Share & Actions */}
            <div className="mt-12 p-8 bg-white/60 rounded-3xl border border-gold-500/10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <h4 className="text-wine-900 font-serif text-xl mb-1">Was this helpful?</h4>
                <p className="text-wine-900/60 text-sm">Share it with your friends or fellow students!</p>
              </div>
              <div className="flex items-center gap-3">
                <Button onClick={() => handleShare('facebook')} size="icon" variant="outline" className="rounded-full border-gold-500/20 hover:text-blue-600"><Facebook className="w-4 h-4" /></Button>
                <Button onClick={() => handleShare('twitter')} size="icon" variant="outline" className="rounded-full border-gold-500/20 hover:text-sky-500"><Twitter className="w-4 h-4" /></Button>
                <Button onClick={() => handleShare('mail')} size="icon" variant="outline" className="rounded-full border-gold-500/20 hover:text-red-500"><Mail className="w-4 h-4" /></Button>
                <Button onClick={() => handleShare('copy')} size="icon" variant="outline" className="rounded-full border-gold-500/20"><Share2 className="w-4 h-4" /></Button>
                <div className="w-px h-6 bg-gold-500/20 mx-2" />
                <Button variant="ghost" className="text-wine-900 gap-2"><Bookmark className="w-4 h-4" /> Save</Button>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-12">
            {/* Newsletter Card */}
            <div className="bg-wine-900 rounded-3xl p-8 text-gold-400 relative overflow-hidden">
               <div className="absolute -right-12 -top-12 w-32 h-32 bg-gold-400/10 rounded-full blur-3xl" />
               <h3 className="text-2xl font-serif mb-4 relative z-10">Get more tips in your inbox</h3>
               <p className="text-gold-400/60 text-sm mb-6 relative z-10">Join 1,000+ Indore students receiving our bi-weekly guides.</p>
               <input 
                 type="email" 
                 placeholder="your@email.com" 
                 className="w-full bg-wine-800/50 border border-gold-400/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold-400 mb-4"
               />
               <Button className="w-full bg-gold-400 hover:bg-gold-500 text-wine-900 font-bold">Subscribe</Button>
            </div>

            {/* Related Articles */}
            <div>
              <h3 className="text-2xl font-serif text-wine-900 mb-6">Related Readings</h3>
              <div className="space-y-6">
                {relatedArticles.map(rel => (
                  <Link 
                    key={rel.id} 
                    to={`/blog/${rel.id}`}
                    className="group block"
                  >
                    <div className="flex gap-4 items-start">
                      <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0">
                        <img src={rel.image} alt={rel.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                      </div>
                      <div>
                        <Badge className="bg-gold-500/10 text-gold-400 border-none px-2 py-0 text-[10px] uppercase mb-2">
                          {rel.category}
                        </Badge>
                        <h4 className="text-wine-900 font-medium line-clamp-2 leading-snug group-hover:text-gold-500 transition-colors">
                          {rel.title}
                        </h4>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              <Button 
                variant="ghost" 
                onClick={() => navigate('/blog')}
                className="mt-8 w-full group py-6 border border-gold-500/10 hover:border-gold-500/30 text-wine-900"
              >
                View All Articles
                <ChevronRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
