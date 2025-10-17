// import { useEffect, useRef } from "react";
// import { useQuiz } from "../context/QuizContext";
// import { fetchQuestions } from "../services/api";
// import { useNavigate } from "react-router-dom";

// export default function Quiz() {
//   const { state, dispatch } = useQuiz();
//   const navigate = useNavigate();
//   const loadingRef = useRef(false); //not loading the data

//   useEffect(() => {
//     if (loadingRef.current) return;
//     /*
//       Before starting the fetch, the code checks loadingRef.current.
//       If true, it means a fetch is already in progress, so the function stops here.
//       If false, we continue to fetch questions. 
//     */

//     async function loadQuizData() {
//       try {
//         loadingRef.current = true;
//         dispatch({ type: "SET_LOADING" });//to show loading spinner

//         const questions = await fetchQuestions(state.settings);//Fetches quiz questions based on selected category & difficulty
//         dispatch({ type: "SET_QUESTIONS", payload: questions });//store fetched questions in global state

//       } catch (err) {
//         dispatch({ type: "SET_ERROR", payload: err.message });
//       } finally {
//         loadingRef.current = false; 
//       }
//     }

//     loadQuizData();

//     // Cleanup function if component unmounts during fetch
//     return () => {
//       loadingRef.current = false; 
//     };

//   }, [state.settings]); //re-run if settings change

//   // Loading state
//   if (state.loading) {
//     return (
//       <div className="flex flex-col items-center justify-center h-screen text-xl">
//         Loading questions...
//       </div>
//     );
//   }

//   // Error state
//   if (state.error) {
//     const isRateLimited = state.error.includes("Rate limited");
//     return (
//       <div className="flex flex-col items-center justify-center h-screen space-y-4">
//         <p
//           className={`font-semibold ${
//             isRateLimited ? "text-orange-600" : "text-red-600"
//           }`}
//         >
//           {state.error}
//         </p>
//         <button
//           onClick={() => window.location.reload()}
//           className={`text-white px-4 py-2 rounded ${
//             isRateLimited
//               ? "bg-orange-500 hover:bg-orange-600"
//               : "bg-blue-600 hover:bg-blue-700"
//           }`}
//         >
//           {isRateLimited ? "Try Again Later" : "Retry"}
//         </button>
//       </div>
//     );
//   }

//   const currentQuestion = state.questions[state.currentIndex]; // gets the current question
//   if (!currentQuestion) return null; // if no question exists render nothing

//   // Handle answer click
//   const handleAnswer = (selected) => {
//     if (selected === currentQuestion.correct) {
//       //compare selected answer by user
//       dispatch({ type: "INCREMENT_SCORE" }); //if correct increament the score
//     }

//     if (state.currentIndex + 1 < state.questions.length) {
//       dispatch({ type: "NEXT_QUESTION" });
//     } else {
//       navigate("/results");
//     }
//   };

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
//       <h2 className="text-2xl font-bold text-blue-700 mb-6">
//         Question {state.currentIndex + 1} / {state.questions.length}
//       </h2>

//       <div className="bg-white rounded-2xl shadow-md p-6 max-w-lg w-full">
//         <p className="text-lg font-medium mb-4">{currentQuestion.question}</p>
//         <div className="grid gap-3">
//           {currentQuestion.answers.map((ans, idx) => (
//             <button
//               key={idx}
//               onClick={() => handleAnswer(ans)}
//               className="border border-gray-300 rounded-md p-2 hover:bg-blue-100"
//             >
//               {ans}
//             </button>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

import { useEffect, useRef, useState } from "react";
import { useQuiz } from "../context/QuizContext";
import { fetchQuestions } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Quiz() {
  const { state, dispatch } = useQuiz();
  const navigate = useNavigate();

  const [timer, setTimer] = useState(30);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const timerRef = useRef(null);
  const loadingRef = useRef(false);

  // Load questions once 
  useEffect(() => {
    if (loadingRef.current) return;

    async function loadQuiz() {
      try {
        loadingRef.current = true;
        dispatch({ type: "SET_LOADING" });
        const questions = await fetchQuestions(state.settings);
        dispatch({ type: "SET_QUESTIONS", payload: questions });
      } catch (err) {
        dispatch({ type: "SET_ERROR", payload: err.message });
      } finally {
        loadingRef.current = false;
      }
    }

    loadQuiz();
  }, [dispatch, state.settings]);

  const currentQuestion = state.questions[state.currentIndex];

  //  Timer logic
  useEffect(() => {
    if (!currentQuestion) return;

    setTimer(30);
    setSelectedAnswer(state.selectedAnswers[state.currentIndex] || null);

    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimer((t) => t - 1);
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [currentQuestion, state.currentIndex, state.selectedAnswers]);

  //  Auto next when timer runs out
  useEffect(() => {
    if (timer === 0) {
      handleNext(true);
    }
  }, [timer]);

  //  Handlers
  const handleSelectAnswer = (answer) => {
    setSelectedAnswer(answer);
    dispatch({
      type: "SET_SELECTED_ANSWER",
      payload: { index: state.currentIndex, answer },
    });
  };

  const handleNext = (auto = false) => {
    clearInterval(timerRef.current);

    const correctAnswer = currentQuestion?.correct;
    const userAnswer = state.selectedAnswers[state.currentIndex];

    if (!auto && userAnswer === correctAnswer) {
      dispatch({ type: "INCREMENT_SCORE" });
    }

    if (state.currentIndex + 1 < state.questions.length) {
      dispatch({ type: "NEXT_QUESTION" });
    } else {
      navigate("/review");
    }
  };

  //  Always return something (no early return before hooks)
  if (state.loading) {
    return (
      <div className="flex items-center justify-center h-screen text-lg">
        Loading questions...
      </div>
    );
  }

  if (state.error) {
    const isRateLimited = state.error.includes("Rate limited");
    return (
      <div className="flex flex-col items-center justify-center h-screen space-y-4">
        <p
          className={`font-semibold ${
            isRateLimited ? "text-orange-600" : "text-red-600"
          }`}
        >
          {state.error}
        </p>
        <button
          onClick={() => window.location.reload()}
          className={`text-white px-4 py-2 rounded ${
            isRateLimited
              ? "bg-orange-500 hover:bg-orange-600"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {isRateLimited ? "Try Again Later" : "Retry"}
        </button>
      </div>
    );
  }

  if (!currentQuestion) {
    return (
      <div className="flex items-center justify-center h-screen text-lg">
        No questions found.
      </div>
    );
  }

  // Main quiz UI
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      <h2 className="text-2xl font-bold text-blue-700 mb-2">
        Question {state.currentIndex + 1} / {state.questions.length}
      </h2>

      <p className="mb-4 text-lg font-medium">
        ⏱ Time Left: <span className="text-red-500">{timer}s</span>
      </p>

      <div className="bg-white rounded-2xl shadow-md p-6 max-w-lg w-full">
        <p className="text-lg font-medium mb-4">{currentQuestion.question}</p>

        <div className="grid gap-3">
          {currentQuestion.answers.map((ans, idx) => (
            <button
              key={idx}
              onClick={() => handleSelectAnswer(ans)}
              className={`border rounded-md p-2 transition-colors duration-200 text-left
                ${
                  selectedAnswer === ans
                    ? "bg-blue-300 border-blue-700"
                    : "border-gray-300 hover:bg-blue-100"
                }`}
            >
              {ans}
            </button>
          ))}
        </div>

        <div className="flex justify-end mt-6">
          {state.currentIndex + 1 === state.questions.length ? (
            <button
              onClick={() => handleNext(false)}
              className="px-6 py-2 rounded-md bg-green-600 text-white font-semibold hover:bg-green-700"
            >
              Submit Quiz
            </button>
          ) : (
            <button
              onClick={() => handleNext(false)}
              className="px-6 py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700"
            >
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
