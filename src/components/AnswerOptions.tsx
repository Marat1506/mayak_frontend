import React from 'react';
import type{ AnswerOption } from '../types/Question';
import { TipTapRenderer } from './TipTapRenderer';

interface AnswerOptionsProps {
  options: AnswerOption[];
  selectedAnswer: string | null;
  onAnswerSelect: (answerId: string) => void;
  disabled: boolean;
  isChecked: boolean;
  correctAnswer?: string;
}

export const AnswerOptions: React.FC<AnswerOptionsProps> = ({
  options,
  selectedAnswer,
  onAnswerSelect,
  disabled,
  isChecked,
  correctAnswer
}) => {
  const getOptionClassName = (optionId: string) => {
    let className = 'answer-option';
    
    if (disabled) className += ' disabled';
    if (selectedAnswer === optionId) className += ' selected';
    
    if (isChecked && correctAnswer) {
      if (optionId === correctAnswer) {
        className += ' correct';
      } else if (selectedAnswer === optionId && optionId !== correctAnswer) {
        className += ' incorrect';
      }
    }
    
    return className;
  };

  return (
    <div className="answer-options">
      {options.map((option) => (
        <label 
          key={option.id}
          className={getOptionClassName(option.id)}
        >
          <input
            type="radio"
            name="answer"
            value={option.id}
            checked={selectedAnswer === option.id}
            onChange={() => onAnswerSelect(option.id)}
            disabled={disabled}
          />
          <div className="option-content">
            <TipTapRenderer content={option.content} />
          </div>
        </label>
      ))}
    </div>
  );
};