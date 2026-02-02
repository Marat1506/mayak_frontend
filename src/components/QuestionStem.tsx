import React, { useState, useRef, useEffect } from 'react';
import type{ TipTapContent } from '../types/Question';
import { TipTapRenderer } from './TipTapRenderer';

interface QuestionStemProps {
  content: TipTapContent;
}

export const QuestionStem: React.FC<QuestionStemProps> = ({ content }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [needsExpansion, setNeedsExpansion] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current) {
      const element = contentRef.current;
      // Проверяем, превышает ли контент максимальную высоту
      setNeedsExpansion(element.scrollHeight > 200);
    }
  }, [content]);

  return (
    <div className="question-stem">
      <div 
        ref={contentRef}
        className={`stem-content ${isExpanded ? 'expanded' : 'collapsed'} ${needsExpansion ? 'has-overflow' : ''}`}
      >
        <TipTapRenderer content={content} />
      </div>
      
      {needsExpansion && (
        <button 
          className="expand-button"
          onClick={() => setIsExpanded(!isExpanded)}
          aria-label={isExpanded ? 'Свернуть' : 'Развернуть полностью'}
        >
          {isExpanded ? 'Свернуть' : 'Развернуть полностью'}
        </button>
      )}
    </div>
  );
};