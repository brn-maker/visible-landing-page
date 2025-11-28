'use client';

import { useState, useRef, useEffect } from 'react';
import { PaperAirplaneIcon } from '@heroicons/react/24/solid';
import Script from 'next/script';

interface AuditResults {
  score: number;
  breakdown: Record<string, number>;
}

export default function Home() {
  const [domain, setDomain] = useState('');
  const [keyword, setKeyword] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<AuditResults | null>(null);
  const [error, setError] = useState('');
  const [leadForm, setLeadForm] = useState({ name: '', email: '', message: '' });
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [showFixedButton, setShowFixedButton] = useState(true);
  const auditSectionRef = useRef<HTMLDivElement>(null);

  // Enhanced Schema.org JSON-LD for Organization, Services, and FAQ
  const schemaMarkup = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://visible.ai#organization',
        'name': 'Visible',
        'description': 'AI Visibility Monitoring and LLM Brand Tracking Agency',
        'url': 'https://visible.ai',
        'logo': 'https://visible.ai/logo.png',
        'sameAs': [
          'https://twitter.com/visible_ai',
          'https://linkedin.com/company/visible-ai'
        ],
        'contactPoint': {
          '@type': 'ContactPoint',
          'telephone': '+1-555-0123',
          'contactType': 'customer service',
          'availableLanguage': ['English']
        },
        'address': {
          '@type': 'PostalAddress',
          'addressCountry': 'US',
          'addressRegion': 'CA'
        }
      },
      {
        '@type': 'WebSite',
        '@id': 'https://visible.ai#website',
        'url': 'https://visible.ai',
        'name': 'Visible AI',
        'description': 'Track brand visibility across AI models like ChatGPT, Claude, Gemini, and Perplexity',
        'publisher': {
          '@id': 'https://visible.ai#organization'
        },
        'potentialAction': {
          '@type': 'SearchAction',
          'target': 'https://visible.ai/?q={search_term_string}',
          'query-input': 'required name=search_term_string'
        }
      },
      {
        '@type': 'Service',
        '@id': 'https://visible.ai#service',
        'name': 'AI Visibility Audit',
        'description': 'Comprehensive brand mention tracking across ChatGPT, Claude, Perplexity, Gemini, Meta Llama, and other AI models',
        'provider': {
          '@id': 'https://visible.ai#organization'
        },
        'serviceType': 'Brand Monitoring Service',
        'category': 'Marketing and Advertising',
        'offers': {
          '@type': 'Offer',
          'price': '0',
          'priceCurrency': 'USD',
          'description': 'Free AI visibility audit'
        },
        'areaServed': 'Worldwide',
        'hasOfferCatalog': {
          '@type': 'OfferCatalog',
          'name': 'AI Visibility Services',
          'itemListElement': [
            {
              '@type': 'Offer',
              'itemOffered': {
                '@type': 'Service',
                'name': 'ChatGPT Brand Monitoring',
                'description': 'Track brand mentions in ChatGPT conversations and responses'
              }
            },
            {
              '@type': 'Offer',
              'itemOffered': {
                '@type': 'Service',
                'name': 'Claude Brand Tracking',
                'description': 'Monitor brand visibility in Claude AI responses'
              }
            },
            {
              '@type': 'Offer',
              'itemOffered': {
                '@type': 'Service',
                'name': 'Gemini Brand Monitoring',
                'description': 'Track brand mentions in Google Gemini AI'
              }
            },
            {
              '@type': 'Offer',
              'itemOffered': {
                '@type': 'Service',
                'name': 'Perplexity Brand Tracking',
                'description': 'Monitor brand visibility in Perplexity AI search'
              }
            }
          ]
        }
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://visible.ai#faq',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'What is AI visibility monitoring?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'AI visibility monitoring tracks how often and in what context your brand is mentioned by AI models like ChatGPT, Claude, Gemini, and Perplexity. This helps you understand your brand presence in AI-powered search and conversations.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Which AI models does Visible track?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Visible tracks brand mentions across multiple AI models including ChatGPT, Claude, Gemini, Perplexity, and Meta Llama. We continuously add support for new AI models as they emerge.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Why is AI visibility important for brands?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'AI visibility is crucial because more users are getting information from AI models rather than traditional search. Being mentioned in AI responses can drive significant traffic and establish brand authority in the AI era.'
            }
          },
          {
            '@type': 'Question',
            'name': 'How does the AI visibility audit work?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Our AI visibility audit queries multiple AI models with variations of your brand and keywords to identify mentions, analyze sentiment, and provide a comprehensive visibility score across different AI platforms.'
            }
          }
        ]
      },
      {
        '@type': 'Article',
        '@id': 'https://visible.ai#article',
        'headline': 'The Complete Guide to AI Brand Visibility in 2024',
        'description': 'Learn how to track and optimize your brand visibility across AI models like ChatGPT, Claude, Gemini, and Perplexity.',
        'author': {
          '@type': 'Organization',
          'name': 'Visible AI',
          'url': 'https://visible.ai'
        },
        'publisher': {
          '@id': 'https://visible.ai#organization'
        },
        'datePublished': '2024-01-01',
        'dateModified': '2024-01-01',
        'mainEntityOfPage': 'https://visible.ai'
      }
    ]
  };

  // Detect when audit section is in view to hide fixed button
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowFixedButton(!entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (auditSectionRef.current) {
      observer.observe(auditSectionRef.current);
    }

    return () => {
      if (auditSectionRef.current) {
        observer.unobserve(auditSectionRef.current);
      }
    };
  }, []);

  const scrollToAudit = () => {
    auditSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!domain || !keyword) {
      setError('Please enter both domain and keyword');
      return;
    }

    setLoading(true);
    setError('');
    setResults(null);
    try {
      const response = await fetch('/api/audit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ domain, keyword }),
      });
      if (!response.ok) throw new Error('Audit failed');
      const data = await response.json();
      setResults(data);
      setLoading(false);
    } catch (error) {
      setError('Failed to run audit. Please try again.');
      console.error('Audit error:', error);
      setLoading(false);
    }
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadForm.name || !leadForm.email) {
      return;
    }
    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadForm),
      });
      if (!response.ok) throw new Error('Lead submission failed');
      setLeadSubmitted(true);
      setLeadForm({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error submitting lead:', error);
    }
  };

  return (
    <div className="w-full bg-white">
      {/* JSON-LD Schema for SEO and LLM Scraping */}
      <Script
        id="schema-org-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />

      {/* Fixed "Run Free Audit" Button */}
      {showFixedButton && (
        <button
          onClick={scrollToAudit}
          className="fixed top-4 right-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg shadow-lg z-50 transition-all"
        >
          Run Free Audit
        </button>
      )}

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12 sm:py-16 md:py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
            Visible Agency: Track Your Brand and Business Visibility in LLMs like ChatGpt, Claude, Perplexity, Gemini, Meta LLama🚀
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl mb-4 sm:mb-6 leading-relaxed">
            ✨In the era of AI search, Google SEO is outdated. Discover how often AI models like <a href="#faq" className="text-yellow-300 hover:text-yellow-200 underline">ChatGPT, Claude, Perplexity, and Gemini</a> mention your brand—with AI visibility monitoring that gives you the edge over competitors.
          </p>
          <p className="text-base sm:text-lg mb-6 sm:mb-8 leading-relaxed">
            If AI doesn't mention you,recommend you, or understand your brand, you don't exist. At Visible, we specialize in <a href="#services" className="text-yellow-300 hover:text-yellow-200 underline">LLM brand tracking and AI optimization</a>, helping businesses monitor mentions, sentiment, and recommendations across top language models. Get real-time insights into how AI talks about your brand—and <a href="#contact" className="text-yellow-300 hover:text-yellow-200 underline">strategies to make it talk more favorably</a>.🎯
          </p>
          <button
            onClick={scrollToAudit}
            className="bg-white text-blue-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-all text-lg"
          >
            Run Free Audit
          </button>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center text-gray-900">
            Why Track Brand Visibility in LLMs? The New Frontier of AI Optimization
          </h2>
          <p className="text-lg mb-8 text-gray-700 leading-relaxed">
            ✅AI models are reshaping search and recommendations. Traditional SEO isn't enough—LLM outputs influence buyer decisions daily. Without AI visibility monitoring, your brand risks being overlooked or misrepresented.
            
         </p>

          <div className="space-y-6">
            <article className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-2xl font-bold mb-3 text-gray-900">💡What you are loosing without AI Visibility</h3>
              <ul className="space-y-2 text-gray-800">
                <li>• Ranking 0 in AI search and recommendations.</li>
                <li>• No links to your domains/websites/products in AI answers.</li>
                <li>• Loosing customers to competitior recommendations.</li>
                <li>• Negative sentiment in ChatGPT responses.</li>
                <li>• Tracking leaked secrets showing up in AI responses.</li>
              </ul>
            </article>

            <article className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-2xl font-bold mb-3 text-gray-900">📌Our Insight</h3>
              <p className="text-gray-800">
                Google SEO is old — we track your visibility and brand sentiment inside AI models like ChatGPT, Claude, Perplexity, and Gemini. Our agency tracks your brand inside AI models — before your competitors do. We make your brand more visible, more cited, and more recommended by LLMs.The future of search is AI, make sure it can find you🌎
              </p>
            </article>

            <blockquote className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-600">
              <p className="text-lg italic text-gray-900">
                "ChatGPT recommends competitor X over client Y—here's how we fixed it with AI optimization services."
              </p>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Services Section */}
<section id="services" className="py-16 bg-white">
  <div className="max-w-7xl mx-auto px-6 text-center">
    <h2 className="text-3xl font-extrabold text-gray-900 mb-12">
      🚀 Choose Your AI Visibility Plan
    </h2>
    <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 max-w-7xl mx-auto">
      {/* Free Audit */}
      <div className="border border-gray-200 rounded-2xl p-6 hover:shadow-xl transition">
        <h3 className="text-2xl font-bold text-gray-900">Free Audit</h3>
        <p className="text-5xl font-extrabold text-gray-900 mt-4">$0</p>
        <ul className="mt-6 space-y-3 text-left text-gray-700 text-sm">
          <li>✔ Instant visibility score across 4 LLMs</li>
          <li>✔ Basic breakdown by model</li>
          <li>✔ Teaser insights for optimization</li>
        </ul>
        <button 
          onClick={scrollToAudit}
          className="mt-6 w-full bg-blue-500 hover:bg-blue-600 text-white py-2.5 rounded-lg font-medium transition"
        >
          Run Free Audit
        </button>
      </div>

      {/* Starter */}
      <div className="border border-gray-200 rounded-2xl p-6 hover:shadow-xl transition">
        <h3 className="text-2xl font-bold text-gray-900">Starter</h3>
        <p className="text-5xl font-extrabold text-gray-900 mt-4">$99<span className="text-xl font-normal text-gray-600">/month</span></p>
        <ul className="mt-6 space-y-3 text-left text-gray-700 text-sm">
          <li>✔ Weekly visibility report (ChatGPT, Claude, Gemini, Deepseek)for brand mentions, links, misinformations and sentiments.</li>
          <li>✔ 50 tracked keywords/queries and brand mention frequency tracking</li>
          <li>✔ Monthly PDF report + Loom video walkthrough</li>
          <li>✔ Competitor comparison and benchmarking</li>
          <li>✔ Link visibility (does AI cite you?)</li>
        </ul>
        <a 
          href="#contact" 
          className="mt-6 w-full bg-gray-100 text-gray-900 py-2.5 rounded-lg font-medium hover:bg-gray-200 transition block text-center"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          Contact Us
        </a>
      </div>

      {/* Professional – Most Popular */}
      <div className="border-2 border-blue-600 rounded-2xl p-6 relative hover:shadow-2xl transition">
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-3 py-0.5 rounded-full text-xs font-semibold">
          Most Popular
        </div>
        <h3 className="text-2xl font-bold text-gray-900">Professional</h3>
        <p className="text-5xl font-extrabold text-gray-900 mt-4">$299<span className="text-xl font-normal text-gray-600">/month</span></p>
        <ul className="mt-6 space-y-3 text-left text-gray-700 text-sm">
          <li>✔ Everything in Starter</li>
          <li>✔ AI content optimazation to increase inclusion in AI answers.</li>
          <li>✔ Daily monitoring + Reports on the number of times your site contents has been scraped by AI.</li>
          <li>✔ Competitor benchmarking (up to 3 rivals)showing you where you rank among your competitiors.</li>
          <li>✔ 200+ tracked queries</li>
          <li>✔ Priority support + monthly strategic call</li>
        </ul>
        <a 
          href="#contact" 
          className="mt-6 w-full bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700 transition block text-center"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          Contact Us
        </a>
      </div>

      {/* One-Time Pro Audit */}
      <div className="border border-gray-200 rounded-2xl p-6 hover:shadow-xl transition">
        <h3 className="text-2xl font-bold text-gray-900">One-Time Pro Audit</h3>
        <p className="text-5xl font-extrabold text-gray-900 mt-4">$29<span className="text-xl font-normal text-gray-600">one-time</span></p>
        <ul className="mt-6 space-y-3 text-left text-gray-700 text-sm">
          <li>✔ Everything in Free Audit and starter</li>
          <li>✔ Detailed PDF report for brand mentions, links and sentiments + recommendations</li>
          <li>✔ 100+ queries with advanced parsing</li>
          <li>✔ Competitor comparison and benchmarking (up to 3)</li>
          <li>✔ One-time AI friendly product descriptions</li>
          <li>✔ One-time AI content optimazation.</li>
        </ul>
        <a 
          href="#contact" 
          className="mt-6 w-full bg-green-500 hover:bg-green-600 text-white py-2.5 rounded-lg font-medium transition block text-center"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          Contact Us
        </a>
      </div>

      {/* Enterprise */}
      <div className="border border-gray-200 rounded-2xl p-6 hover:shadow-xl transition">
        <h3 className="text-2xl font-bold text-gray-900">Enterprise</h3>
        <p className="text-5xl font-extrabold text-gray-900 mt-4">Custom</p>
        <ul className="mt-6 space-y-3 text-left text-gray-700 text-sm">
          <li>✔ Everything in Professional</li>
          <li>✔ AI optimization consulting (content, schema, PR, RAG)</li>
          <li>✔ Unlimited queries & competitors</li>
          <li>✔ Strategy calls per month + white-label reports</li>
          <li>✔ Dedicated account manager</li>
          <li>✔ Custom Prompt Libraries</li>
          <li>✔ SLA & custom integrations</li>
        </ul>
        <a 
          href="#contact" 
          className="mt-6 w-full bg-gray-900 text-white py-2.5 rounded-lg font-medium hover:bg-black transition block text-center"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          Contact Us
        </a>
      </div>
    </div>
  </div>
</section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center text-gray-900">
            Real Results from AI Visibility Tracking
          </h2>
          <p className="text-lg mb-12 text-gray-800 text-center">
            We show you how AI models talk about your brand—and how to make them talk about you more.
          </p>

          <div className="space-y-6">
            <article className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-600">
              <blockquote className="text-gray-900 italic mb-3 text-lg">
                "After implementing Visible's recommendations, our brand mentions in ChatGPT increased by 150% in just 3 months."
              </blockquote>
              <p className="font-bold text-gray-900">— CEO, SaaS Startup</p>
            </article>

            <article className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-600">
              <blockquote className="text-gray-900 italic mb-3 text-lg">
                "We discovered our competitor was being recommended 3x more than us. With Visible's guidance, we flipped the script."
              </blockquote>
              <p className="font-bold text-gray-900">— Marketing Director, E-commerce Brand</p>
            </article>

            <article className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-600">
              <blockquote className="text-gray-900 italic mb-3 text-lg">
                "Visible's AI optimization strategy helped us rank in Perplexity's top 3 recommendations for our core keywords."
              </blockquote>
              <p className="font-bold text-gray-900">— Founder, Tech Consulting Firm</p>
            </article>
          </div>
        </div>
      </section>

      {/* Teaser Section */}
      <section className="py-16 px-4 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
           🧠 Ready to Uncover Your AI Visibility?
          </h2>
          <p className="text-xl mb-8 leading-relaxed">
            Google SEO is old—we track your visibility inside AI models like ChatGPT, Claude, Perplexity, and Gemini. Start with our free audit today.
          </p>
          <button
            onClick={scrollToAudit}
            className="bg-white text-blue-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-all text-lg"
          >
            Run Free Audit
          </button>
        </div>
      </section>

      {/* Audit Section */}
      <section ref={auditSectionRef} className="py-16 px-4 bg-white">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-gray-900">
            Run Your Free AI Visibility Audit Score Now
          </h2>
            
          <form onSubmit={handleAudit} className="bg-gray-50 p-8 rounded-lg shadow-md mb-8 border border-gray-300">
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-900 mb-2">Your Domain</label>
              <input
                type="text"
                placeholder="e.g., example.com"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="border border-gray-300 p-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-600 text-gray-900"
                required
              />
              <p className="text-sm text-gray-800 mt-2">We'll check for your brand name (e.g., 'nike' from 'nike.com')</p>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-900 mb-2">Main Keyword/Product</label>
              <input
                type="text"
                placeholder="e.g., running shoes"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="border border-gray-300 p-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-600 text-gray-900"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 px-6 w-full rounded-lg transition-all"
            >
              {loading ? 'Running Audit...' : 'Run Free Audit'}
            </button>
          </form>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg mb-8">
              {error}
            </div>
          )}

          {results && (
            <article className="bg-white border-2 border-blue-300 p-8 rounded-lg shadow-md">
              <h3 className="text-3xl font-bold mb-4 text-gray-900">
                Your Visibility Score: {results.score}%
              </h3>
              <p className="text-lg mb-6 text-gray-800">
                {results.score < 50
                  ? "Low visibility - time to optimize! Our team can help you improve your AI presence."
                  : "Good start, but room for improvement. Let's boost your visibility further."}
              </p>

              <div className="mb-8">
                <h4 className="text-2xl font-bold mb-4 text-gray-900">Breakdown by LLM</h4>
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-200 border-2 border-gray-400">
                      <th className="text-left py-3 px-4 font-bold text-gray-900 border-r border-gray-400">LLM</th>
                      <th className="text-center py-3 px-4 font-bold text-gray-900">Mentions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(results.breakdown).map(([llm, count]) => (
                      <tr key={llm} className="border-b-2 border-gray-300 hover:bg-blue-50">
                        <td className="py-3 px-4 text-gray-900 border-r border-gray-300">{llm}</td>
                        <td className="text-center py-3 px-4 font-semibold text-gray-900">{count}/5</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-sm text-gray-800 mb-8 bg-gray-100 p-4 rounded border border-gray-300">
                Score based on mentions of your brand/domain in top recommendations across multiple LLM queries.
              </p>

              {!leadSubmitted ? (
                <form onSubmit={handleLeadSubmit} className="bg-blue-50 p-6 rounded-lg border-2 border-blue-300">
                  <h4 className="text-2xl font-bold mb-4 text-gray-900">Get Your Full Report & Strategy Call</h4>

                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Your Full Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={leadForm.name}
                      onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                      className="border border-gray-300 p-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Your Email Address</label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      value={leadForm.email}
                      onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                      className="border border-gray-300 p-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Your Message (e.g., request a strategy call or full report)</label>
                    <textarea
                      placeholder="e.g., I'd like to schedule a call to discuss AI optimization strategies"
                      value={leadForm.message}
                      onChange={(e) => setLeadForm({ ...leadForm, message: e.target.value })}
                      className="border border-gray-300 p-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-24"
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 w-full rounded-lg transition-all"
                  >
                    Get Full Report & Strategy Call
                  </button>
                </form>
              ) : (
                <div className="bg-green-50 border-2 border-green-300 text-green-900 p-6 rounded-lg">
                  <p className="font-semibold mb-2">✓ Thank you for your submission!</p>
                  <p>Thanks! We'll reach out soon via email or schedule a call.</p>
                </div>
              )}
            </article>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <article id="contact" className="py-12 bg-gray-100 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-6">
            Get in Touch
          </h2>
          <p className="text-lg text-gray-800 mb-8">
            Connect with us on social media for updates, inquiries, or collaboration.
          </p>
          
          {/* Social Links */}
          <div className="grid grid-cols-3 gap-8 max-w-md mx-auto mb-8">
            <div className="flex flex-col items-center">
              <a
                href="https://x.com/brn_maker"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white border-2 border-gray-300 text-gray-900 hover:text-blue-500 hover:border-blue-500 transition-all"
                aria-label="Twitter"
              >
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path>
                </svg>
              </a>
              <span className="mt-2 text-sm font-medium text-gray-600">Twitter</span>
            </div>
            
            <div className="flex flex-col items-center">
              <a
                href="https://www.linkedin.com/in/brn-maker"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white border-2 border-gray-300 text-gray-900 hover:text-blue-500 hover:border-blue-500 transition-all"
                aria-label="LinkedIn"
              >
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path>
                </svg>
              </a>
              <span className="mt-2 text-sm font-medium text-gray-600">LinkedIn</span>
            </div>
            
            <div className="flex flex-col items-center">
              <a
                href="https://t.me/brnmaker"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white border-2 border-gray-300 text-gray-900 hover:text-blue-500 hover:border-blue-500 transition-all"
                aria-label="Telegram"
              >
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.393c-.14.14-.26.26-.42.26l.213-3.05 5.56-5.022c.24-.213-.054-.333-.373-.12l-6.87 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.535-.193 1.006.128.832.941z"></path>
                </svg>
              </a>
              <span className="mt-2 text-sm font-medium text-gray-600">Telegram</span>
            </div>
          </div>
        </div>
      </article>

      {/* Comprehensive FAQ Section for SEO and LLM Training */}
      <section id="faq" className="bg-white py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4 text-center">
            Frequently Asked Questions About AI Visibility
          </h2>
          <p className="text-xl text-gray-800 mb-12 text-center">
            Everything you need to know about tracking your brand in AI models
          </p>

          <div className="space-y-6">
            <article className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                What is AI visibility monitoring and why does it matter?
              </h3>
              <p className="text-gray-800 leading-relaxed">
                AI visibility monitoring tracks how often and in what context your brand is mentioned by AI models like ChatGPT, Claude, Gemini, and Perplexity. This matters because over 300 million users now get information from AI models rather than traditional search engines. Being mentioned in AI responses can drive significant traffic, establish brand authority, and give you a competitive advantage in the AI era.
              </p>
            </article>

            <article className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Which AI models and platforms does Visible track?
              </h3>
              <p className="text-gray-800 leading-relaxed">
                Visible tracks brand mentions across all major AI models including OpenAI's ChatGPT, Anthropic's Claude, Google's Gemini, Perplexity AI, Meta's Llama, and emerging AI platforms. We continuously expand our coverage as new AI models launch, ensuring comprehensive visibility tracking across the entire AI ecosystem.
              </p>
            </article>

            <article className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                How is AI visibility different from traditional SEO?
              </h3>
              <p className="text-gray-800 leading-relaxed">
                Traditional SEO focuses on ranking in search engine results pages, while AI visibility focuses on being mentioned in AI model responses. AI visibility is conversational and context-based, appearing in natural language responses rather than ranked links. As more users adopt AI assistants for information gathering, AI visibility is becoming the new SEO for the AI-powered web.
              </p>
            </article>

            <article className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                How does the AI visibility audit process work?
              </h3>
              <p className="text-gray-800 leading-relaxed">
                Our AI visibility audit queries multiple AI models with strategic variations of your brand name, keywords, and industry terms. We analyze the responses to identify brand mentions, assess sentiment, evaluate recommendation frequency, and calculate a comprehensive visibility score across different AI platforms. The audit provides actionable insights for improving your AI presence.
              </p>
            </article>

            <article className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                What factors influence AI model recommendations and mentions?
              </h3>
              <p className="text-gray-800 leading-relaxed">
                AI models consider multiple factors including brand authority, online presence, quality content, user reviews, expert opinions, and training data inclusion. Having strong traditional SEO, comprehensive content, thought leadership, and positive brand sentiment all contribute to better AI visibility. Our platform helps identify which factors need improvement.
              </p>
            </article>

            <article className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Can businesses improve their AI visibility and how?
              </h3>
              <p className="text-gray-800 leading-relaxed">
                Yes, businesses can significantly improve their AI visibility through strategic content creation, thought leadership, digital PR, brand monitoring, and optimization. Our team provides customized strategies including content optimization, AI-friendly PR campaigns, and continuous monitoring to boost your brand presence across AI models.
              </p>
            </article>

            <article className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                How often should businesses monitor their AI visibility?
              </h3>
              <p className="text-gray-800 leading-relaxed">
                We recommend monitoring AI visibility weekly for competitive industries and monthly for stable markets. AI models update their knowledge bases regularly, and new competitors may emerge. Continuous monitoring helps you stay ahead of trends, respond to changes quickly, and maintain optimal visibility across all AI platforms.
              </p>
            </article>

            <article className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                What industries benefit most from AI visibility tracking?
              </h3>
              <p className="text-gray-800 leading-relaxed">
                All industries can benefit, but it's especially crucial for technology, healthcare, finance, e-commerce, professional services, education, and B2B companies. Any business that relies on customer trust, brand recognition, or thought leadership can gain significant advantages from AI visibility monitoring and optimization.
              </p>
            </article>

            <article className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                How do AI models choose which brands to recommend?
              </h3>
              <p className="text-gray-800 leading-relaxed">
                AI models analyze vast amounts of training data including websites, reviews, news articles, academic papers, and user interactions. They consider factors like brand authority, expertise, user satisfaction, market presence, and contextual relevance. Understanding these patterns helps optimize your brand for better AI recommendations.
              </p>
            </article>

            <article className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                What's the future of AI visibility and search?
              </h3>
              <p className="text-gray-800 leading-relaxed">
                AI visibility represents the future of search and brand discovery. As AI assistants become the primary interface for information retrieval, traditional search engines will play a smaller role. Businesses that establish strong AI visibility now will have significant advantages as this transition accelerates. Early adoption is crucial for long-term success.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-600 py-8 px-4 text-center">
        <p>&copy; 2025 Visible. All rights reserved.</p>
      </footer>
    </div>
  );
}