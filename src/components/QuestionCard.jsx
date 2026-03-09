import React from 'react';

const QuestionCard = ({ question, options, handleAnswerOptionClick, currentQuestionIndex, totalQuestions }) => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
      <div className="mb-6">
        <div className="text-gray-600 text-sm mb-2">
          Question {currentQuestionIndex + 1} / {totalQuestions}
        </div>
        <div className="text-2xl font-semibold text-gray-800">
          {question}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4">
        {options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswerOptionClick(option.isCorrect)}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-4 rounded-md transition duration-200 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
          >
            {option.answerText}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;
