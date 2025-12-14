import React from 'react';
import { Link } from 'react-router-dom';
import CtaButton from '../components/CtaButton';
import { industryData } from '../data/industryData';

const HomePage: React.FC = () => {
  return (
    <div className="space-y-16 md:space-y-24">
      {/* Hero Section */}
      <section className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-extrabold text-brand-dark tracking-tighter mb-4">
          Scale Revenue. Build Trust Faster.
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-8">
          Strengthen your Market–Message Fit so your value is clear, credible, and understood on first contact.
        </p>
        <CtaButton to="/contact">Request an MMF Audit</CtaButton>
      </section>

      {/* Early Problem Recognition */}
      <section className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-brand-dark tracking-tight mb-4">Early Problem Recognition</h2>
        <div className="space-y-4 text-gray-600 text-lg">
            <p>In complex financial markets, strong products often underperform because their message lags behind their maturity.</p>
            <p>When buyers don’t grasp value quickly, trust forms late, sales cycles stretch, and decisions stall—regardless of product quality.</p>
        </div>
      </section>

      {/* Market-Message Fit Explanation */}
      <section className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-brand-dark tracking-tight mb-4">What is Market–Message Fit?</h2>
        <div className="space-y-4 text-gray-600 text-lg">
            <p>Market–Message Fit is the precise alignment between what your product does and how your market perceives its value.</p>
            <p>When this alignment is strong, growth accelerates. When it's weak, friction increases, sales stall, and capital is wasted.</p>
            <p>We help financial companies achieve this clarity, transforming their value proposition into a powerful commercial asset.</p>
        </div>
      </section>

      {/* Services Section */}
      <section className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-brand-dark tracking-tight mb-2">How We Help</h2>
        <p className="text-lg text-gray-600 mb-10">Clarity, delivered through disciplined communication.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="font-bold text-lg mb-2">Executive Ghostwriting</h3>
            <p className="text-gray-600 text-sm">Build authority and influence with thought leadership that reflects your unique insight and voice.</p>
          </div>
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="font-bold text-lg mb-2">Product & Market Positioning</h3>
            <p className="text-gray-600 text-sm">Define your market category and articulate your value with a precision that eliminates competition.</p>
          </div>
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="font-bold text-lg mb-2">Content & Messaging Systems</h3>
            <p className="text-gray-600 text-sm">Develop scalable systems for creating articles, research, and documents that drive commercial outcomes.</p>
          </div>
        </div>
      </section>

      {/* Industry Links */}
      <section className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-brand-dark tracking-tight text-center mb-8">Specialized Expertise</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {industryData.map((industry) => (
            <Link key={industry.slug} to={`/industries/${industry.slug}`} className="block p-4 bg-white border border-gray-200 rounded-lg text-center hover:shadow-md hover:border-brand-accent transition-all duration-200">
              <h4 className="font-semibold text-brand-dark">{industry.name}</h4>
            </Link>
          ))}
        </div>
      </section>

    </div>
  );
};

export default HomePage;