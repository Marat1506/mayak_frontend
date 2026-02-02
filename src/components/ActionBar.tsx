import React from 'react';

interface ActionBarProps {
  selectedAnswer: string | null;
  isChecked: boolean;
  isLoading: boolean;
  onCheckAnswer: () => void;
  onNextQuestion?: () => void;
  error: string | null;
}

export const ActionBar: React.FC<ActionBarProps> = ({
  selectedAnswer,
  isChecked,
  isLoading,
  onCheckAnswer,
  onNextQuestion,
  error
}) => {
  const checkButtonDisabled = !selectedAnswer || isLoading || isChecked;

  return (
    <div className="action-bar">
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}
      
      <div className="action-buttons">
        <button
          className="check-answer-btn"
          onClick={onCheckAnswer}
          disabled={checkButtonDisabled}
        >
          {isLoading ? 'Проверяем...' : 'Проверить ответ'}
        </button>
        
        {isChecked && onNextQuestion && (
          <button
            className="next-question-btn"
            onClick={onNextQuestion}
          >
            Следующий вопрос
          </button>
        )}
      </div>
    </div>
  );
};