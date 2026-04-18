import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { newsConfig } from '../config';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Search, Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react';

export function BlogPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArticles = newsConfig.articles.filter(article =>
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#EFE9E1] pt-24 pb-20">
      <SEO 
        title="Student Living Guide & Housing Tips | Stutel Indore"
        description="Get expert advice on student life in Indore. From budgeting tips to finding the best hostels near DAVV and SGSITS, our guides help you settle in faster."
        keywords="student blog Indore, Indore student life, student housing tips, Indore city guide for students, Stutel Indore blog"
      />
      <div className="container-custom">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <Badge className="bg-gold-500/10 text-gold-400 border-none mb-4 px-3 py-1">
            {newsConfig.subtitle}
          </Badge>
          <h1 className="text-4xl md:text-5xl font-serif text-wine-900 mb-6 leading-tight">
            {newsConfig.mainTitle}
          </h1>
          <p className="text-wine-900/60 text-lg leading-relaxed mb-8">
            Expert advice, local guides, and essential tips to help you navigate your student life in Indore with ease.
          </p>

          {/* Search Bar */}
          <div className="relative max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-wine-900/40" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles, tips, guides..."
              className="pl-12 h-14 bg-white/80 border-gold-500/20 rounded-2xl focus:border-gold-500 transition-all text-wine-900"
            />
          </div>
        </div>

        {/* Article Grid */}
        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="group bg-white/80 rounded-3xl overflow-hidden border border-gold-500/10 hover:border-gold-500/30 transition-all duration-500 hover:shadow-xl hover:shadow-gold-500/5 flex flex-col"
              >
                {/* Image Container */}
                <div className="aspect-[16/9] overflow-hidden relative">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-wine-900/90 text-gold-400 backdrop-blur-md border-none">
                      {article.category}
                    </Badge>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-4 text-wine-900/40 text-xs mb-4">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {article.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      5 min read
                    </span>
                  </div>

                  <h3 className="text-xl font-serif text-wine-900 mb-3 group-hover:text-gold-500 transition-colors line-clamp-2 leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-wine-900/60 text-sm mb-6 line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>

                  <div className="mt-auto">
                    <Button
                      onClick={() => navigate(`/blog/${article.id}`)}
                      variant="ghost"
                      className="p-0 h-auto text-wine-900 font-semibold group/btn hover:bg-transparent"
                    >
                      Read Full Article
                      <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white/40 rounded-3xl border border-dashed border-gold-500/20">
            <BookOpen className="w-12 h-12 text-gold-500/30 mx-auto mb-4" />
            <h3 className="text-xl font-serif text-wine-900 mb-2">No articles found</h3>
            <p className="text-wine-900/60">Try searching for different keywords or browse all categories.</p>
            <Button
              variant="outline"
              onClick={() => setSearchQuery('')}
              className="mt-6 border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-wine-100"
            >
              Clear Search
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
