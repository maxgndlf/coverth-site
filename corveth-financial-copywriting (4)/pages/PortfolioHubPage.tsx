import React from 'react';
import { Link } from 'react-router-dom';
import { portfolioData } from '../data/portfolioData';

const PortfolioHubPage: React.FC = () => {
  return (
    <div>
      <div className="max-w-2xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark tracking-tighter mb-4">
          Engagement Scenarios
        </h1>
        <p className="text-lg text-gray-600">
          Representative projects illustrating how we apply Market–Message Fit to drive commercial outcomes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {portfolioData.map((item) => (
          <Link
            key={item.slug}
            to={`/portfolio/${item.slug}`}
            className="block bg-white p-6 rounded-lg border border-gray-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
          >
            <div className="flex flex-col h-full">
              <div className="flex-grow">
                <span className="text-sm font-semibold text-brand-accent tracking-wider uppercase">
                  {item.niche}
                </span>
                <h3 className="text-xl font-bold text-brand-dark mt-2 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {item.summary}
                </p>
              </div>
              <div className="mt-6">
                <span className="font-semibold text-brand-accent group-hover:underline">
                  View Scenario →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default PortfolioHubPage;