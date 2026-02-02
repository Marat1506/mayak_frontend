import React, { useState, useEffect, useCallback, useRef } from 'react';
import type{ Question, QuestionCardState } from '../types/Question';
import { QuestionStem } from './QuestionStem';
import { AnswerOptions } from './AnswerOptions';
import { ActionBar } from './ActionBar';
import { ExplanationPanel } from './ExplanationPanel';

interface QuestionCardProps {
  question: Question;
  isDemoMode?: boolean;
  onNextQuestion?: () => void;
  onUpgrade?: () => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  isDemoMode = false,
  onNextQuestion,
  onUpgrade
}) => {
  const [state, setState] = useState<QuestionCardState>({
    selectedAnswer: null,
    isChecked: false,
    isLoading: false,
    error: null
  });

  const abortControllerRef = useRef<AbortController | null>(null);
  const debounceTimeoutRef = useRef<number | null>(null);

  // Сброс состояния при смене вопроса
  useEffect(() => {
    setState({
      selectedAnswer: null,
      isChecked: false,
      isLoading: false,
      error: null
    });
    
    // Отменяем предыдущие запросы
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  }, [question.id]);

  const handleAnswerSelect = useCallback((answerId: string) => {
    if (state.isChecked || state.isLoading) return;
    
    setState(prev => ({
      ...prev,
      selectedAnswer: answerId,
      error: null
    }));
  }, [state.isChecked, state.isLoading]);

  const checkAnswerAPI = async (questionId: string, answerId: string, signal: AbortSignal) => {
    // Имитация API запроса
    return new Promise<{ correct: boolean }>((resolve, reject) => {
      const timeout = setTimeout(() => {
        if (signal.aborted) {
          reject(new Error('Request aborted'));
          return;
        }
        
        // Имитация случайной ошибки API (10% вероятность)
        if (Math.random() < 0.1) {
          reject(new Error('API Error'));
          return;
        }
        
        resolve({ correct: answerId === question.correctAnswer });
      }, 1000);

      signal.addEventListener('abort', () => {
        clearTimeout(timeout);
        reject(new Error('Request aborted'));
      });
    });
  };

  const handleCheckAnswer = useCallback(() => {
    if (!state.selectedAnswer || state.isLoading || state.isChecked) return;

    // Дебаунс для предотвращения быстрых кликов
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }

    debounceTimeoutRef.current = setTimeout(async () => {
      // Отменяем предыдущий запрос
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      const abortController = new AbortController();
      abortControllerRef.current = abortController;

      setState(prev => ({
        ...prev,
        isLoading: true,
        error: null
      }));

      try {
        await checkAnswerAPI(question.id, state.selectedAnswer!, abortController.signal);
        
        if (!abortController.signal.aborted) {
          setState(prev => ({
            ...prev,
            isChecked: true,
            isLoading: false
          }));
        }
      } catch (error) {
        if (!abortController.signal.aborted) {
          setState(prev => ({
            ...prev,
            error: 'Ошибка проверки ответа. Попробуйте еще раз.',
            isLoading: false
          }));
        }
      }
    }, 300);
  }, [state.selectedAnswer, state.isLoading, state.isChecked, question.id, question.correctAnswer]);

  const showExplanation = state.isChecked;
  const answerOptionsDisabled = state.isLoading || state.isChecked;

  return (
    <div className="question-card">
      <div className="question-header">
        <h2>Вопрос {question.id}</h2>
      </div>

      <QuestionStem content={question.stem} />

      <AnswerOptions
        options={question.options}
        selectedAnswer={state.selectedAnswer}
        onAnswerSelect={handleAnswerSelect}
        disabled={answerOptionsDisabled}
        isChecked={state.isChecked}
        correctAnswer={question.correctAnswer}
      />

      <ActionBar
        selectedAnswer={state.selectedAnswer}
        isChecked={state.isChecked}
        isLoading={state.isLoading}
        onCheckAnswer={handleCheckAnswer}
        onNextQuestion={onNextQuestion}
        error={state.error}
      />

      {showExplanation && (
        <ExplanationPanel
          explanation={question.explanation}
          correctAnswer={question.correctAnswer}
          selectedAnswer={state.selectedAnswer}
          isDemoMode={isDemoMode}
          onUpgrade={onUpgrade}
        />
      )}
    </div>
  );
};