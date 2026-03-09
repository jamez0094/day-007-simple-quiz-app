import React from 'react';

const ResultScreen = ({ score, totalQuestions, handleRestartQuiz }) => {
  const percentage = (score / totalQuestions) * 100;
  const message = 
    percentage === 100 ? 'Perfect Score!' : 
    percentage >= 70 ? 'Great Job!' : 
    percentage >= 40 ? 'Good Effort!' : 
    'Keep Practicing!';

  return (
    <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md text-center">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">Quiz Completed!</h2>
      <p className="text-xl text-gray-700 mb-2">
        You scored <span className="font-bold text-blue-600">{score}</span> out of <span className="font-bold text-gray-800">{totalQuestions}</span> questions.
      </p>
      <p className="text-lg text-gray-600 mb-6">{message}</p>
      <button
        onClick={handleRestartQuiz}
        className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 px-4 rounded-md transition duration-200 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50"
      >
        Restart Quiz
      </button>
    </div>
  );
};

export default ResultScreen;
