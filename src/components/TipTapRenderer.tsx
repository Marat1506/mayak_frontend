import React from 'react';
import type{ TipTapContent } from '../types/Question';

interface TipTapRendererProps {
  content: TipTapContent;
  className?: string;
}

export const TipTapRenderer: React.FC<TipTapRendererProps> = ({ content, className = '' }) => {
  const renderNode = (node: any, index: number): React.ReactNode => {
    switch (node.type) {
      case 'paragraph':
        return (
          <p key={index} className="mb-2">
            {node.content?.map((child: any, childIndex: number) => renderNode(child, childIndex))}
          </p>
        );
      
      case 'text':
        let element = <span key={index}>{node.text}</span>;
        
        if (node.marks) {
          node.marks.forEach((mark: any) => {
            switch (mark.type) {
              case 'bold':
                element = <strong key={index}>{element}</strong>;
                break;
              case 'italic':
                element = <em key={index}>{element}</em>;
                break;
            }
          });
        }
        
        return element;
      
      case 'math_inline':
        return <KaTeXRenderer key={index} latex={node.attrs?.latex || ''} inline />;
      
      case 'math_block':
        return <KaTeXRenderer key={index} latex={node.attrs?.latex || ''} />;
      
      default:
        return <span key={index}>{JSON.stringify(node)}</span>;
    }
  };

  return (
    <div className={`tiptap-content ${className}`}>
      {content.content?.map((node, index) => renderNode(node, index))}
    </div>
  );
};

interface KaTeXRendererProps {
  latex: string;
  inline?: boolean;
}

const KaTeXRenderer: React.FC<KaTeXRendererProps> = ({ latex, inline = false }) => {
  try {
    // Имитация KaTeX рендеринга (в реальном проекте здесь был бы katex.render)
    return (
      <span 
        className={`katex-render ${inline ? 'katex-inline' : 'katex-block'}`}
        title={`LaTeX: ${latex}`}
      >
        {latex}
      </span>
    );
  } catch (error) {
    return (
      <span className="katex-error" title="Ошибка рендеринга формулы">
        <code>{latex}</code>
        <span className="error-icon">⚠️</span>
      </span>
    );
  }
};