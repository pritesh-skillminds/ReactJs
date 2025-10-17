import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuiz } from "../context/QuizContext";

export default function Home() {
  const { state, dispatch } = useQuiz(); //connets to global quize context
  
  const navigate = useNavigate();

  //store temporary user inputes
  const [category, setCategory] = useState(state.settings.category);
  const [difficulty, setDifficulty] = useState(state.settings.difficulty);

  function handleStart() {
    dispatch({
      // send action obj to the reducer (quizReducer)
      type: "SET_SETTINGS",
      payload: { category, difficulty },
    });

    // Move to the Quiz page
    navigate("/quiz");
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
      <h1 className="text-3xl font-bold mb-8 text-blue-700">
        🎮 Quiz Battle App
      </h1>

      <div className="bg-white p-6 rounded-2xl shadow-md w-80">
        {/* Category Dropdown */}
        <label className="block mb-4">
          <span className="text-gray-700 font-medium">Select Category:</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)} //updates state whenever the user selects a new option
            className="w-full border rounded-md p-2 mt-1"
          >
            <option value="0">Any Category</option>
            <option value="9">General Knowledge</option>
            <option value="21">Sports</option>
            <option value="23">History</option>
            <option value="17">Science & Nature</option>
          </select>
        </label>

        {/* Difficulty Dropdown */}
        <label className="block mb-6">
          <span className="text-gray-700 font-medium">Select Difficulty:</span>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="w-full border rounded-md p-2 mt-1"
          >
            <option value="any">Any</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </label>

        {/* Start Quiz Button */}
        <button
          onClick={handleStart}
          className="w-full bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700"
        >
          Start Quiz
        </button>
      </div>
    </div>
  );
}

/* 

| Concept            | Where                                   | What It Does                                   |
| ------------------ | --------------------------------------- | ---------------------------------------------- |
| **useState**       | `[category, setCategory]`               | Tracks local dropdown selections               |
| **useQuiz()**      | `const { state, dispatch } = useQuiz()` | Connects component to **global quiz context**  |
| **dispatch**       | `dispatch({ type, payload })`           | Sends action to `quizReducer`                  |
| **action.type**    | `"SET_SETTINGS"`                        | Tells reducer which update to perform          |
| **action.payload** | `{ category, difficulty }`              | Contains data needed for updating global state |
| **useNavigate()**  | `navigate("/quiz")`                     | Redirects user to Quiz page                    |
| **Dropdowns**      | `<select>`                              | UI for selecting quiz options                  |
| **Button**         | `<button onClick={handleStart}>`        | Starts quiz and updates global state           |



User opens Home page.

useQuiz() gives access to global state (current settings) and dispatch.

User selects a category and difficulty — stored in local state.

When they click Start Quiz:

dispatch({ type: "SET_SETTINGS", payload: { category, difficulty } })
→ updates global settings in QuizContext.

navigate("/quiz") redirects user to Quiz page.

On Quiz page, you can use the updated global settings (state.settings) to fetch questions from the API.


 */
