import { useQuiz } from "../context/QuizContext";
import { useNavigate } from "react-router-dom";

export default function Results() {
  const { state, dispatch } = useQuiz();
  const navigate = useNavigate();

  const totalQuestions = state.questions.length;
  const score = state.score;

  // Determine performance message
  let message = "";
  if (score >= 9) message = "Champion! 🏆";
  else if (score >= 7) message = "Great Job! 🎉";
  else if (score >= 4) message = "Good Effort! 👍";
  else message = "Keep Practicing! 💪";

  const handleRetry = () => {
    dispatch({ type: "RESET_QUIZ" });
    navigate("/");
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-50 p-6">
      {/* Header */}
      <h1 className="text-4xl font-bold text-blue-700 mb-4">Quiz Completed!</h1>
      <p className="text-xl font-semibold mb-6">{message}</p>

      {/* Score Card */}
      <div className="bg-white rounded-2xl shadow-md p-6 w-full max-w-md mb-6 text-center">
        <p className="text-2xl font-bold">Your Score</p>
        <p className="text-5xl font-extrabold text-green-600">{score} / {totalQuestions}</p>
      </div>

      {/* Detailed Review */}
      <div className="w-full max-w-2xl space-y-4 mb-6">
        {state.questions.map((q, idx) => {
          const userAnswer = q.userAnswer || "Not Attempted";
          const isCorrect = userAnswer === q.correct;
          return (
            <div key={idx} className="bg-white p-4 rounded-lg shadow-md">
              <p className="font-medium mb-2">{idx + 1}. {q.question}</p>
              <p className={`mb-1 ${isCorrect ? "text-green-600" : "text-red-600"}`}>
                Your Answer: {userAnswer}
              </p>
              {!isCorrect && <p className="text-blue-700">Correct Answer: {q.correct}</p>}
            </div>
          );
        })}
      </div>

      {/* Buttons */}
      <div className="flex space-x-4">
        <button
          onClick={handleRetry}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Retry
        </button>
        <button
          onClick={() => navigate("/")}
          className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
        >
          Home
        </button>
      </div>
    </div>
  );
}
