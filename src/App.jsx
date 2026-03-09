import React, { useState } from 'react';
import quizQuestions from './QuizData';
import QuestionCard from './components/QuestionCard';
import ResultScreen from './components/ResultScreen';

function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswerOptionClick = (isCorrect) => {
    if (isCorrect) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestionIndex + 1;
    if (nextQuestion < quizQuestions.length) {
      setCurrentQuestionIndex(nextQuestion);
    } else {
      setShowResult(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowResult(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-400 to-purple-500 p-4">
      {showResult ? (
        <ResultScreen
          score={score}
          totalQuestions={quizQuestions.length}
          handleRestartQuiz={handleRestartQuiz}
        />
      ) : (
        <QuestionCard
          question={quizQuestions[currentQuestionIndex].questionText}
          options={quizQuestions[currentQuestionIndex].answerOptions}
          handleAnswerOptionClick={handleAnswerOptionClick}
          currentQuestionIndex={currentQuestionIndex}
          totalQuestions={quizQuestions.length}
        />
      )}
    </div>
  );
}

export default App;
