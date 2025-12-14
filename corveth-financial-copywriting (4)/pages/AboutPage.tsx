
import React from 'react';
import CtaButton from '../components/CtaButton';

const AboutPage: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark tracking-tighter mb-8">
        We believe clarity is a commercial advantage.
      </h1>

      <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
        <p>
          CORVETH was founded on a simple observation: the most successful companies in complex markets are often not the ones with the most features, but the ones with the clearest message. In the high-stakes worlds of finance and technology, ambiguity is a liability. It slows down sales, confuses investors, and erodes trust.
        </p>
        <p>
          Our philosophy is one of disciplined communication. We strip away the jargon, eliminate the hype, and focus on articulating value with an intelligent, lucid, and economical voice.
        </p>
        
        <div>
            <h2 className="text-2xl font-bold text-brand-dark tracking-tight mt-12 mb-4">Who We Serve</h2>
            <p>
            We partner with ambitious companies in high-stakes financial verticals where precision and trust are paramount:
            </p>
            <ul className="list-disc pl-5">
                <li>Payments</li>
                <li>Lending</li>
                <li>Fintech</li>
                <li>Banking</li>
                <li>Crypto</li>
                <li>Investments</li>
            </ul>
        </div>

        <div>
            <h2 className="text-2xl font-bold text-brand-dark tracking-tight mt-12 mb-4">Our Method</h2>
            <p>
            Our process is direct and commercially grounded, designed to produce results, not just deliverables.
            </p>
            <ol className="list-decimal pl-5 space-y-2">
                <li><strong>Understand the Product:</strong> We go deep to understand the technology, the features, and the unique capabilities you bring to the market.</li>
                <li><strong>Understand the Market:</strong> We analyze the competitive landscape, the customer mindset, and the specific pain points your product solves.</li>
                <li><strong>Articulate Value with Precision:</strong> We bridge the gap, translating your product's power into a clear, compelling message that resonates with your market and drives action.</li>
            </ol>
        </div>

        <div className="text-center pt-12">
          <CtaButton to="/contact">Work With Me</CtaButton>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
