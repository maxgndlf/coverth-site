
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { industryData } from '../data/industryData';
import CtaButton from '../components/CtaButton';

const IndustryPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const industry = industryData.find((i) => i.slug === slug);

  if (!industry) {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold">Industry Not Found</h1>
        <Link to="/" className="text-brand-accent hover:underline mt-4 inline-block">
          &larr; Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark tracking-tighter mb-4">
          {industry.name}
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">{industry.valueProposition}</p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="prose prose-lg max-w-none text-gray-700">
            <h2 className="font-bold text-brand-dark">Common Messaging Failures</h2>
            <ul className="list-disc pl-5">
                {industry.commonFailures.map((failure, index) => (
                    <li key={index}>{failure}</li>
                ))}
            </ul>

            <h2 className="font-bold text-brand-dark">How Market–Message Fit Resolves These Challenges</h2>
            <p>{industry.solution}</p>
        </div>
        <div className="bg-white p-6 rounded-lg border border-gray-200 sticky top-24">
            <h3 className="font-bold text-brand-dark text-lg mb-4">Relevant Deliverables</h3>
            <ul className="space-y-2">
                {industry.deliverables.map((item, index) => (
                    <li key={index} className="flex items-start">
                        <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                        <span className="text-gray-700">{item}</span>
                    </li>
                ))}
            </ul>
        </div>
      </div>

      <div className="text-center mt-16">
          <CtaButton to="/contact">Discuss Your Project</CtaButton>
      </div>
    </div>
  );
};

export default IndustryPage;
