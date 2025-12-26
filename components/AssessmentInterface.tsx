"use client";

import { Question } from "@/lib/assessment-data";
import { memo, useMemo } from "react";

interface Props {
  questions: Question[];
  currentIndex: number;
  answers: { [questionId: number]: string };
  timeRemaining: number;
  onAnswerChange: (questionId: number, answer: string) => void;
  onNext: () => void;
  onPrevious: () => void;
  onGoToQuestion: (index: number) => void;
  onSubmit: () => void;
}

function AssessmentInterface({
  questions,
  currentIndex,
  answers,
  timeRemaining,
  onAnswerChange,
  onNext,
  onPrevious,
  onGoToQuestion,
  onSubmit,
}: Props) {
  const currentQuestion = questions[currentIndex];

  // Memoize timer calculations to prevent re-computation
  const { minutes, seconds, timerColor } = useMemo(() => {
    const mins = Math.floor(timeRemaining / 60);
    const secs = timeRemaining % 60;
    const color =
      timeRemaining < 300
        ? "bg-red-100 text-red-600 animate-pulse"
        : timeRemaining < 600
        ? "bg-amber-100 text-amber-600"
        : "bg-blue-100 text-blue-600";
    return { minutes: mins, seconds: secs, timerColor: color };
  }, [timeRemaining]);

  // Memoize progress calculation
  const { answeredCount, progress } = useMemo(() => {
    const count = Object.keys(answers).length;
    const prog = (count / questions.length) * 100;
    return { answeredCount: count, progress: prog };
  }, [answers, questions.length]);

  const renderQuestionInput = () => {
    const currentAnswer = answers[currentQuestion.id] || "";

    switch (currentQuestion.type) {
      case "mcq":
        return (
          <div className="space-y-3">
            {currentQuestion.options?.map((option, index) => (
              <div
                key={index}
                onClick={() => onAnswerChange(currentQuestion.id, option)}
                className={`flex items-start p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:shadow-md ${
                  currentAnswer === option
                    ? "border-blue-500 bg-blue-50 shadow-md"
                    : "border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50/50"
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 mr-3 flex-shrink-0 ${
                    currentAnswer === option
                      ? "border-blue-500 bg-blue-500"
                      : "border-gray-300"
                  }`}
                >
                  {currentAnswer === option && (
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  )}
                </div>
                <span className="text-gray-800">{option}</span>
              </div>
            ))}
          </div>
        );

      case "truefalse":
        return (
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => onAnswerChange(currentQuestion.id, "true")}
              className={`flex flex-col items-center justify-center p-8 border-2 rounded-2xl cursor-pointer transition-all duration-200 hover:shadow-lg ${
                currentAnswer.toLowerCase() === "true"
                  ? "border-emerald-500 bg-emerald-50 shadow-lg scale-[1.02]"
                  : "border-gray-200 bg-white hover:border-emerald-300 hover:bg-emerald-50/50"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${
                  currentAnswer.toLowerCase() === "true"
                    ? "bg-emerald-500"
                    : "bg-gray-100"
                }`}
              >
                <svg
                  className={`w-6 h-6 ${
                    currentAnswer.toLowerCase() === "true"
                      ? "text-white"
                      : "text-gray-400"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <span
                className={`text-xl font-bold ${
                  currentAnswer.toLowerCase() === "true"
                    ? "text-emerald-700"
                    : "text-gray-700"
                }`}
              >
                Vrai
              </span>
            </button>
            <button
              type="button"
              onClick={() => onAnswerChange(currentQuestion.id, "false")}
              className={`flex flex-col items-center justify-center p-8 border-2 rounded-2xl cursor-pointer transition-all duration-200 hover:shadow-lg ${
                currentAnswer.toLowerCase() === "false"
                  ? "border-red-500 bg-red-50 shadow-lg scale-[1.02]"
                  : "border-gray-200 bg-white hover:border-red-300 hover:bg-red-50/50"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${
                  currentAnswer.toLowerCase() === "false"
                    ? "bg-red-500"
                    : "bg-gray-100"
                }`}
              >
                <svg
                  className={`w-6 h-6 ${
                    currentAnswer.toLowerCase() === "false"
                      ? "text-white"
                      : "text-gray-400"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </div>
              <span
                className={`text-xl font-bold ${
                  currentAnswer.toLowerCase() === "false"
                    ? "text-red-700"
                    : "text-gray-700"
                }`}
              >
                Faux
              </span>
            </button>
          </div>
        );

      case "written":
        return (
          <textarea
            value={currentAnswer}
            onChange={(e) => onAnswerChange(currentQuestion.id, e.target.value)}
            className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 resize-none outline-none hover:border-gray-300"
            rows={6}
            placeholder="Écrivez votre réponse ici..."
          />
        );

      case "command":
        return (
          <div>
            <input
              type="text"
              value={currentAnswer}
              onChange={(e) =>
                onAnswerChange(currentQuestion.id, e.target.value)
              }
              className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 font-mono bg-slate-50 outline-none hover:border-gray-300"
              placeholder="Tapez votre commande ou réponse..."
            />
            <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              Tapez la commande ou la réponse technique demandée
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-50 flex flex-col">
      {/* Header with Timer */}
      <div className="bg-white/80 backdrop-blur-sm shadow-lg border-b border-blue-100 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Évaluation IT & Cybersécurité
            </h1>
            <p className="text-sm text-gray-500 font-medium">
              Question {currentIndex + 1} sur {questions.length}
            </p>
          </div>
          <div
            className={`px-6 py-2 rounded-2xl font-mono text-2xl font-bold ${timerColor}`}
          >
            {String(minutes).padStart(2, "0")}:
            {String(seconds).padStart(2, "0")}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-gray-100 h-1.5">
          <div
            className="bg-gradient-to-r from-blue-500 to-cyan-500 h-1.5 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            {/* Question Type Badge */}
            <div className="mb-4 flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold rounded-full ${
                  currentQuestion.type === "mcq"
                    ? "bg-purple-100 text-purple-700"
                    : currentQuestion.type === "truefalse"
                    ? "bg-amber-100 text-amber-700"
                    : currentQuestion.type === "written"
                    ? "bg-teal-100 text-teal-700"
                    : "bg-slate-100 text-slate-700"
                }`}
              >
                {currentQuestion.type === "mcq" && "📋 Choix multiple"}
                {currentQuestion.type === "truefalse" && "⚖️ Vrai/Faux"}
                {currentQuestion.type === "written" && "✏️ Réponse écrite"}
                {currentQuestion.type === "command" && "💻 Commande/Technique"}
              </span>
              <span className="text-xs text-gray-400 font-medium">
                {currentQuestion.points} point
                {currentQuestion.points > 1 ? "s" : ""}
              </span>
            </div>

            {/* Question */}
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-8 leading-relaxed">
              {currentQuestion.question}
            </h2>

            {/* Answer Input */}
            {renderQuestionInput()}

            {/* Navigation */}
            <div className="flex justify-between items-center mt-10 pt-6 border-t border-gray-100">
              <button
                onClick={onPrevious}
                disabled={currentIndex === 0}
                className="flex items-center gap-2 px-5 py-2.5 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Précédent
              </button>

              <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-full">
                <span className="text-sm font-medium text-gray-600">
                  {answeredCount} / {questions.length}
                </span>
                <span className="text-xs text-gray-400">réponses</span>
              </div>

              {currentIndex < questions.length - 1 ? (
                <button
                  onClick={onNext}
                  className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  Suivant
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              ) : (
                <button
                  onClick={() => {
                    if (
                      window.confirm(
                        "Êtes-vous sûr de vouloir soumettre votre évaluation ? Cette action est irréversible."
                      )
                    ) {
                      onSubmit();
                    }
                  }}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-bold hover:from-emerald-600 hover:to-teal-600 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-[1.02]"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Soumettre
                </button>
              )}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="mt-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-sm font-bold text-gray-600 mb-4 flex items-center gap-2">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 10h16M4 14h16M4 18h16"
                />
              </svg>
              Navigation rapide
            </h3>
            <div className="grid grid-cols-10 gap-2">
              {questions.map((q, index) => (
                <button
                  key={q.id}
                  onClick={() => onGoToQuestion(index)}
                  className={`w-10 h-10 rounded-xl font-bold text-sm transition-all duration-200 hover:scale-110 ${
                    index === currentIndex
                      ? "bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-md"
                      : answers[q.id]
                      ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                      : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Export with React.memo to prevent unnecessary re-renders
// Returns true when props are EQUAL (skip re-render), false when different (do re-render)
export default memo(AssessmentInterface, (prevProps, nextProps) => {
  // Re-render only if timer changed, question changed, or answers changed
  const timeChanged = prevProps.timeRemaining !== nextProps.timeRemaining;
  const questionChanged = prevProps.currentIndex !== nextProps.currentIndex;
  const answersChanged = prevProps.answers !== nextProps.answers;

  // Return true to SKIP re-render (props are equal)
  // Return false to DO re-render (props changed)
  return !timeChanged && !questionChanged && !answersChanged;
});
