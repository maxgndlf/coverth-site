import React, { useEffect } from 'react';

const ContactPage: React.FC = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="w-full">
      <div 
        className="calendly-inline-widget" 
        data-url="https://calendly.com/corveth/30min" 
        style={{ minWidth: '320px', height: '700px' }} 
      />
    </div>
  );
};

export default ContactPage;