import React, { useState } from 'react';
import { QuestionCard } from './components/QuestionCard';
import { mockQuestion, mockQuestionWithoutExplanation, mockQuestionWithKaTeXError } from './mockData';
import './components/QuestionCard.css';
import './App.css';

function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isDemoMode, setIsDemoMode] = useState(false);

  const questions = [mockQuestion, mockQuestionWithoutExplanation, mockQuestionWithKaTeXError];
  const currentQuestion = questions[currentQuestionIndex];

  const handleNextQuestion = () => {
    setCurrentQuestionIndex((prev) => (prev + 1) % questions.length);
  };

  const handleUpgrade = () => {
    alert('Переход на страницу оплаты Premium подписки');
  };

  return (
    <div className="app">
      <div className="app-header">
        <h1>QuestionCard Demo</h1>
        <div className="controls">
          <label className="demo-toggle">
            <input
              type="checkbox"
              checked={isDemoMode}
              onChange={(e) => setIsDemoMode(e.target.checked)}
            />
            Demo режим
          </label>
          <div className="question-counter">
            Вопрос {currentQuestionIndex + 1} из {questions.length}
          </div>
        </div>
      </div>

      <QuestionCard
        key={currentQuestion.id}
        question={currentQuestion}
        isDemoMode={isDemoMode}
        onNextQuestion={handleNextQuestion}
        onUpgrade={handleUpgrade}
      />

      <div className="test-scenarios">
        <h3>Тестовые сценарии:</h3>
        <ul>
          <li>Вопрос 1: Обычный вопрос с формулами и объяснением</li>
          <li>Вопрос 2: Вопрос без объяснения</li>
          <li>Вопрос 3: Вопрос с ошибкой в KaTeX</li>
        </ul>
        <p>Переключите "Demo режим" чтобы увидеть поведение для неоплаченных пользователей.</p>
      </div>
    </div>
  );
}

export default App;
