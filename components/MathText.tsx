
import React from 'react';

interface MathTextProps {
  text: string;
}

const MathText: React.FC<MathTextProps> = ({ text }) => {
  if (!text) return null;

  // Split text by {numerator/denominator} pattern
  const parts = text.split(/(\{.*?\})/g);

  return (
    <span className="inline-flex items-center flex-wrap gap-x-0.5 math-font">
      {parts.map((part, i) => {
        if (part.startsWith('{') && part.endsWith('}')) {
          const content = part.slice(1, -1);
          const fractionParts = content.split('/');
          
          if (fractionParts.length === 2) {
            const [num, den] = fractionParts;
            return (
              <span 
                key={i} 
                className="inline-flex flex-col items-center justify-center align-middle mx-1.5"
                style={{ fontSize: '0.9em', minWidth: '1.2em' }}
              >
                <span className="leading-none pb-1">{num}</span>
                <span className="w-full border-t-2 border-slate-800 h-0"></span>
                <span className="leading-none pt-1">{den}</span>
              </span>
            );
          }
        }
        
        // Process standard math symbols and prevent awkward breaks
        const processed = part
          .replace(/ · /g, '&nbsp;·&nbsp;')
          .replace(/ : /g, '&nbsp;:&nbsp;')
          .replace(/ = /g, '&nbsp;=&nbsp;')
          .replace(/ \+ /g, '&nbsp;+&nbsp;')
          .replace(/ - /g, '&nbsp;-&nbsp;');
          
        return (
          <span 
            key={i} 
            className="inline-block align-middle py-1"
            dangerouslySetInnerHTML={{ __html: processed }} 
          />
        );
      })}
    </span>
  );
};

export default MathText;
