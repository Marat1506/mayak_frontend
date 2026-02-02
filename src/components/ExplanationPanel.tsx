import React from 'react';
import type{ TipTapContent } from '../types/Question';
import { TipTapRenderer } from './TipTapRenderer';

interface ExplanationPanelProps {
  explanation?: TipTapContent;
  correctAnswer: string;
  selectedAnswer: string | null;
  isDemoMode: boolean;
  onUpgrade?: () => void;
}

export const ExplanationPanel: React.FC<ExplanationPanelProps> = ({
  explanation,
  correctAnswer,
  selectedAnswer,
  isDemoMode,
  onUpgrade
}) => {
  if (!explanation) {
    return (
      <div className="explanation-panel">
        <div className="no-explanation">
          Объяснение недоступно для этого вопроса
        </div>
      </div>
    );
  }

  const isCorrect = selectedAnswer === correctAnswer;

  if (isDemoMode) {
    return (
      <div className="explanation-panel demo-mode">
        <div className="correct-answer-indicator">
          <span className={`result-icon ${isCorrect ? 'correct' : 'incorrect'}`}>
            {isCorrect ? '✓' : '✗'}
          </span>
          <span className="result-text">
            {isCorrect ? 'Правильно!' : 'Неправильно'}
          </span>
        </div>
        
        <div className="blurred-content">
          <div className="preview-content">
            <TipTapRenderer content={explanation} />
          </div>
          <div className="gradient-overlay"></div>
        </div>
        
        <div className="upgrade-prompt">
          <h3>Разблокируйте полные объяснения</h3>
          <p>Получите доступ к подробным разборам всех заданий</p>
          <button className="upgrade-cta" onClick={onUpgrade}>
            Получить Premium
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="explanation-panel">
      <div className="correct-answer-indicator">
        <span className={`result-icon ${isCorrect ? 'correct' : 'incorrect'}`}>
          {isCorrect ? '✓' : '✗'}
        </span>
        <span className="result-text">
          {isCorrect ? 'Правильно!' : `Неправильно. Правильный ответ: ${correctAnswer}`}
        </span>
      </div>
      
      <div className="explanation-content">
        <h4>Объяснение:</h4>
        <TipTapRenderer content={explanation} />
      </div>
    </div>
  );
};