import React, { useState } from 'react';
import { useRhythmStore } from '../context/store';
import { BookOpen, Clock } from 'lucide-react';

export default function ReadPage() {
  const { articles } = useRhythmStore();
  const [selectedArticle, setSelectedArticle] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-emerald-50/30 to-white p-8">
      <div className="max-w-4xl mx-auto">
        {selectedArticle ? (
          <ArticleView article={selectedArticle} onBack={() => setSelectedArticle(null)} />
        ) : (
          <>
            {/* Header */}
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-4">
                <BookOpen className="text-emerald-600" size={32} strokeWidth={1.5} />
                <h1 className="text-3xl font-serif text-emerald-950">Read & Reflect</h1>
              </div>
              <p className="text-lg text-sage-700 font-light">
                Stories and insights to inspire your journey back to rhythm.
              </p>
            </div>

            {/* Articles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {articles.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  onClick={() => setSelectedArticle(article)}
                />
              ))}
            </div>

            {/* Testimonials Section */}
            <div className="mt-12">
              <h2 className="text-2xl font-serif text-emerald-950 mb-8">Testimonials</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    name: 'Sarah M.',
                    role: 'Designer',
                    quote: 'Rhythm helped me reclaim 3 hours a day. I feel more present, more creative, more alive.',
                    image: '👩‍🎨',
                  },
                  {
                    name: 'James K.',
                    role: 'Software Engineer',
                    quote: 'Breaking free from constant distraction was the best investment in my mental health.',
                    image: '👨‍💻',
                  },
                  {
                    name: 'Elena L.',
                    role: 'Writer',
                    quote: 'This app gave me back my focus. My writing has never been better.',
                    image: '✍️',
                  },
                  {
                    name: 'Marcus T.',
                    role: 'Teacher',
                    quote: 'I feel more calm, more intentional, more in control of my time and attention.',
                    image: '🧑‍🏫',
                  },
                ].map((testimonial, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl p-8 shadow-soft border border-emerald-100 hover:shadow-medium transition-all"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="text-4xl">{testimonial.image}</div>
                      <div>
                        <p className="font-serif font-bold text-emerald-950">{testimonial.name}</p>
                        <p className="text-sm text-sage-600 font-light">{testimonial.role}</p>
                      </div>
                    </div>
                    <p className="text-sage-700 font-light italic">"{testimonial.quote}"</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function ArticleCard({ article, onClick }) {
  return (
    <button
      onClick={onClick}
      className="text-left bg-white rounded-2xl p-6 shadow-soft border border-emerald-100 hover:shadow-medium hover:border-emerald-300 transition-all group"
    >
      <div className="mb-4">
        <div className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium mb-3">
          {article.type === 'testimonial' ? '💭 Story' : '📖 Article'}
        </div>
        <h3 className="text-lg font-serif font-bold text-emerald-950 group-hover:text-emerald-700 transition-colors">
          {article.title}
        </h3>
      </div>
      <p className="text-sage-700 font-light text-sm mb-4 line-clamp-2">
        {article.excerpt}
      </p>
      <div className="flex items-center justify-between">
        <p className="text-xs text-sage-600 font-light">{article.author}</p>
        <div className="flex items-center gap-1 text-sage-500 text-xs">
          <Clock size={14} />
          {article.readTime} min
        </div>
      </div>
    </button>
  );
}

function ArticleView({ article, onBack }) {
  return (
    <div>
      <button
        onClick={onBack}
        className="mb-8 text-emerald-600 hover:text-emerald-700 font-medium flex items-center gap-2"
      >
        ← Back to Articles
      </button>

      <article className="bg-white rounded-2xl p-12 shadow-soft max-w-2xl mx-auto">
        <div className="mb-8">
          <div className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium mb-4">
            {article.type === 'testimonial' ? '💭 Story' : '📖 Article'}
          </div>
          <h1 className="text-3xl font-serif font-bold text-emerald-950 mb-4">
            {article.title}
          </h1>
          <div className="flex items-center justify-between text-sm text-sage-600 font-light">
            <span>{article.author}</span>
            <span>{article.readTime} min read</span>
          </div>
        </div>

        <div className="prose prose-sm max-w-none text-sage-700 font-light leading-relaxed">
          <p>
            {article.type === 'testimonial'
              ? `"${article.excerpt}" - This is a personal story of transformation and finding balance in a digital world.`
              : article.excerpt}
          </p>

          <p className="mt-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>

          <p className="mt-6">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          </p>

          <div className="mt-8 p-6 bg-emerald-50 rounded-xl border border-emerald-200">
            <p className="text-sm text-emerald-950 font-medium mb-2">💚 Key Insight</p>
            <p className="text-sage-700 font-light">
              The journey to finding your rhythm isn't about perfection—it's about intention.
              Every small step toward mindfulness compounds into lasting change.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-emerald-100">
          <p className="text-sm text-sage-600 font-light">
            Share your story with us. Email: hello@rhythmapp.com
          </p>
        </div>
      </article>
    </div>
  );
}
