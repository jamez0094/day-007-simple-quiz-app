# Simple Quiz App

This is a basic client-side quiz application built with React and styled using Tailwind CSS. It provides a straightforward user interface for answering multiple-choice questions and tracks your score.

## Features

*   **Multiple-Choice Questions:** Presents a series of questions with several answer options.
*   **Score Tracking:** Keeps track of correct answers throughout the quiz.
*   **Result Screen:** Displays your final score at the end of the quiz.
*   **Restart Functionality:** Allows users to easily restart the quiz from the beginning.
*   **Responsive Design:** Styled with Tailwind CSS for a clean and adaptable user experience.

## Tech Stack

*   **React.js:** For building the user interface.
*   **JavaScript:** The core programming language.
*   **Tailwind CSS:** For utility-first styling.

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

Make sure you have Node.js and npm (Node Package Manager) installed on your system.

*   [Node.js](https://nodejs.org/)

### Installation

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd simple-quiz-app
    ```
    (Note: Replace `<repository-url>` with the actual URL if this were a real repository.)

2.  **Install dependencies:**

    Navigate into the project directory and install the necessary npm packages:

    ```bash
    npm install
    ```

### Running the Application

1.  **Start the development server:**

    Once the dependencies are installed, you can start the application in development mode:

    ```bash
    npm start
    ```

2.  **Open in browser:**

    The application will typically open in your default web browser at `http://localhost:3000` (or another port if 3000 is occupied).

## Project Structure

*   `public/`: Contains the `index.html` file.
*   `src/`: Contains the React components, styles, and quiz data.
    *   `src/App.jsx`: The main application component.
    *   `src/index.js`: Renders the root React component.
    *   `src/index.css`: Tailwind CSS directives.
    *   `src/QuizData.js`: Defines the quiz questions.
    *   `src/components/`: Contains reusable UI components.
        *   `QuestionCard.jsx`: Displays a single quiz question and its options.
        *   `ResultScreen.jsx`: Displays the final score and restart option.
*   `package.json`: Project metadata and dependencies.
*   `tailwind.config.js`: Tailwind CSS configuration.
*   `postcss.config.js`: PostCSS configuration for Tailwind CSS.
