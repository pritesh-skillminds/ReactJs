import { useQuiz } from "../context/QuizContext";
import { useNavigate } from "react-router-dom";

export default function Review() {
  const { state } = useQuiz();
  const navigate = useNavigate();

  const handleSubmit = () => {
    navigate("/results");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold text-blue-700 mb-6">Review Answers</h1>

      <div className="w-full max-w-2xl space-y-6">
        {state.questions.map((q, idx) => (
          <div key={idx} className="bg-white shadow-md rounded-xl p-5">
            <p className="font-semibold mb-2">
              {idx + 1}. {q.question}
            </p>
            <p className="text-gray-700">
              <span className="font-medium">Your Answer: </span>
              {state.selectedAnswers[idx] ? (
                <span className="text-blue-600">{state.selectedAnswers[idx]}</span>
              ) : (
                <span className="text-red-500 italic">Not answered</span>
              )}
            </p>
          </div>
        ))}
      </div>

      <button
        onClick={handleSubmit}
        className="mt-8 px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700"
      >
        Submit Quiz
      </button>
    </div>
  );
}
