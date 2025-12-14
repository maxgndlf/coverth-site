import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { portfolioData } from '../data/portfolioData';

const PortfolioItemPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const item = portfolioData.find((p) => p.slug === slug);

  if (!item) {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold">Portfolio Item Not Found</h1>
        <Link to="/portfolio" className="text-brand-accent hover:underline mt-4 inline-block">
          &larr; Back to Engagement Scenarios
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Link to="/portfolio" className="text-sm font-semibold text-brand-accent hover:underline mb-8 inline-block">
        &larr; Back to Engagement Scenarios
      </Link>

      <div className="mb-8">
        <span className="text-base font-semibold text-brand-accent tracking-wider uppercase">
          {item.niche} &bull; {item.category}
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark tracking-tighter mt-2">
          {item.title}
        </h1>
      </div>
      
      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2 prose prose-lg max-w-none text-gray-700">
            <h2 className="font-bold text-brand-dark">Objective</h2>
            <p>{item.objective}</p>

            <h2 className="font-bold text-brand-dark">Approach</h2>
            <ul className="list-disc pl-5">
                {item.approach.map((step, index) => (
                    <li key={index}>{step}</li>
                ))}
            </ul>
            
            <h2 className="font-bold text-brand-dark">Result</h2>
            <p>{item.result}</p>
        </div>
        <div className="md:col-span-1">
            <div className="bg-white p-6 rounded-lg border border-gray-200 sticky top-24">
                <h3 className="font-bold text-brand-dark text-lg mb-4">Project Summary</h3>
                <p className="text-gray-600 mb-6">{item.summary}</p>
                {item.sampleLink && item.sampleLink !== '#' && (
                    <a href={item.sampleLink} target="_blank" rel="noopener noreferrer" className="inline-block w-full text-center bg-brand-accent text-white font-semibold px-6 py-3 rounded-md hover:bg-brand-accent-hover transition-colors duration-300">
                        View Sample
                    </a>
                )}
                 {item.sampleLink === '#' && (
                    <div className="text-center bg-gray-100 text-gray-500 font-semibold px-6 py-3 rounded-md">
                        Sample Available on Request
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioItemPage;