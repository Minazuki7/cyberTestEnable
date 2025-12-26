"use client";

import { useState, useMemo } from "react";
import { AssessmentResult } from "@/lib/types";
import {
  ASSESSMENT_QUESTIONS,
  QUESTION_THEMES,
  ThemeType,
} from "@/lib/assessment-data";
import { calculateThemeScores, generatePDF } from "@/lib/pdf-generator";

interface Props {
  result: AssessmentResult | null;
  staffPassword: string;
}

export default function CompletionScreen({ result, staffPassword }: Props) {
  const [showStaffModal, setShowStaffModal] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [isStaffView, setIsStaffView] = useState(false);

  // Calculate theme scores
  const themeScores = useMemo(() => {
    if (!result) return null;
    return calculateThemeScores(result);
  }, [result]);

  // Group questions by theme
  const questionsByTheme = useMemo(() => {
    const grouped: Record<ThemeType, typeof ASSESSMENT_QUESTIONS> = {
      fundamentals: [],
      networking: [],
      os: [],
      security: [],
    };

    ASSESSMENT_QUESTIONS.forEach((q) => {
      grouped[q.theme].push(q);
    });

    return grouped;
  }, []);

  const handleStaffAccess = () => {
    if (password === staffPassword) {
      setIsStaffView(true);
      setShowStaffModal(false);
      setPasswordError("");
    } else {
      setPasswordError("Mot de passe incorrect");
      setPassword("");
    }
  };

  if (isStaffView && result && themeScores) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-800 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8">
            {/* Header */}
            <div className="border-b border-gray-200 pb-6 mb-6">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-6">
                Résultats de l&apos;Évaluation
              </h1>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-gray-50 rounded-xl p-4">
                  <h2 className="text-lg font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <span className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <svg
                        className="w-5 h-5 text-blue-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                      </svg>
                    </span>
                    Informations Candidat
                  </h2>
                  <div className="space-y-1 text-sm">
                    <p>
                      <span className="font-medium text-gray-600">Nom:</span>{" "}
                      {result.studentInfo.nom}
                    </p>
                    <p>
                      <span className="font-medium text-gray-600">Email:</span>{" "}
                      {result.studentInfo.email}
                    </p>
                    <p>
                      <span className="font-medium text-gray-600">Âge:</span>{" "}
                      {result.studentInfo.age} ans
                    </p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <h2 className="text-lg font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <span className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                      <svg
                        className="w-5 h-5 text-green-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                        />
                      </svg>
                    </span>
                    Détails Évaluation
                  </h2>
                  <div className="space-y-1 text-sm">
                    <p>
                      <span className="font-medium text-gray-600">Date:</span>{" "}
                      {new Date(result.endTime).toLocaleString("fr-FR")}
                    </p>
                    <p>
                      <span className="font-medium text-gray-600">Durée:</span>{" "}
                      {Math.floor(result.duration / 60)}min{" "}
                      {result.duration % 60}s
                    </p>
                    <p>
                      <span className="font-medium text-gray-600">
                        Soumission:
                      </span>{" "}
                      {result.submissionType === "manual"
                        ? "Manuelle"
                        : result.submissionType === "timeout"
                        ? "Temps écoulé"
                        : "Violation"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Overall Score */}
              <div
                className={`rounded-xl p-6 mb-6 ${
                  result.percentage >= 70
                    ? "bg-gradient-to-r from-green-500 to-emerald-600"
                    : result.percentage >= 50
                    ? "bg-gradient-to-r from-yellow-500 to-orange-500"
                    : "bg-gradient-to-r from-red-500 to-rose-600"
                }`}
              >
                <h2 className="text-2xl font-bold text-white mb-1">
                  Score Global: {result.percentage}%
                </h2>
                <p className="text-white/90">
                  {result.score} / {result.totalPoints} points
                </p>
              </div>

              {/* Theme Scores */}
              <div className="bg-blue-50 rounded-xl p-6 mb-6">
                <h2 className="text-lg font-bold text-blue-800 mb-4">
                  Scores par Thème
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {(
                    Object.entries(QUESTION_THEMES) as [ThemeType, string][]
                  ).map(([themeKey, themeName]) => {
                    const score = themeScores[themeKey];
                    if (!score || score.total === 0) return null;

                    const colorClass =
                      score.percentage >= 70
                        ? "bg-green-500"
                        : score.percentage >= 50
                        ? "bg-yellow-500"
                        : "bg-red-500";

                    return (
                      <div
                        key={themeKey}
                        className="bg-white rounded-lg p-4 shadow-sm"
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium text-gray-700 text-sm">
                            {themeName}
                          </span>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-bold text-white ${colorClass}`}
                          >
                            {score.percentage}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                          <div
                            className={`h-2.5 rounded-full ${colorClass} transition-all duration-500`}
                            style={{ width: `${score.percentage}%` }}
                          ></div>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          {score.earned}/{score.total} points
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Violations */}
              {result.violations.length > 0 && (
                <div className="bg-red-50 border-l-4 border-red-500 rounded-r-xl p-4">
                  <h2 className="text-lg font-bold text-red-800 mb-2 flex items-center gap-2">
                    <span>⚠️</span> Violations Détectées:{" "}
                    {result.violations.length}
                  </h2>
                  <ul className="text-red-700 text-sm space-y-1">
                    {result.violations.map((v, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="text-red-400">•</span>
                        {v.type} -{" "}
                        {new Date(v.timestamp).toLocaleTimeString("fr-FR")} -{" "}
                        {v.description}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Questions Grouped by Theme */}
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Questions & Réponses par Thème
            </h2>

            {(Object.entries(QUESTION_THEMES) as [ThemeType, string][]).map(
              ([themeKey, themeName]) => {
                const questions = questionsByTheme[themeKey];
                if (!questions || questions.length === 0) return null;

                return (
                  <div key={themeKey} className="mb-8">
                    <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-4 py-3 rounded-t-xl font-semibold">
                      {themeName} ({themeScores[themeKey]?.earned || 0}/
                      {themeScores[themeKey]?.total || 0} points)
                    </div>
                    <div className="border border-t-0 border-gray-200 rounded-b-xl divide-y divide-gray-100">
                      {questions.map((question, index) => {
                        const studentAnswer = result.answers.find(
                          (a) => a.questionId === question.id
                        );
                        const isCorrect = studentAnswer?.isCorrect || false;

                        return (
                          <div
                            key={question.id}
                            className={`p-4 ${
                              isCorrect ? "bg-green-50/50" : "bg-red-50/50"
                            }`}
                          >
                            <div className="flex justify-between items-start mb-2">
                              <h3 className="font-medium text-gray-800 text-sm flex-1 pr-4">
                                <span className="inline-block bg-gray-200 text-gray-600 px-2 py-0.5 rounded text-xs mr-2">
                                  Q{index + 1}
                                </span>
                                {question.question}
                              </h3>
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap ${
                                  isCorrect
                                    ? "bg-green-200 text-green-800"
                                    : "bg-red-200 text-red-800"
                                }`}
                              >
                                {studentAnswer?.pointsEarned || 0}/
                                {question.points} pts
                              </span>
                            </div>

                            <div className="grid md:grid-cols-2 gap-3 mt-3">
                              <div>
                                <p className="text-xs font-semibold text-gray-500 mb-1">
                                  Réponse Étudiant:
                                </p>
                                <p
                                  className={`text-sm p-2 rounded border ${
                                    isCorrect
                                      ? "bg-green-100 border-green-300"
                                      : "bg-red-100 border-red-300"
                                  }`}
                                >
                                  {studentAnswer?.answer || "Pas de réponse"}
                                </p>
                              </div>
                              <div>
                                <p className="text-xs font-semibold text-gray-500 mb-1">
                                  Réponse Correcte:
                                </p>
                                <p className="text-sm bg-white p-2 rounded border border-gray-200">
                                  {Array.isArray(question.correctAnswer)
                                    ? question.correctAnswer.join(" ou ")
                                    : question.correctAnswer}
                                </p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              }
            )}

            <div className="flex flex-wrap gap-4 mt-8">
              <button
                onClick={() => generatePDF(result)}
                className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all duration-200 flex items-center gap-2"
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
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Télécharger PDF
              </button>
              <button
                onClick={() => {
                  const dataStr = JSON.stringify(result, null, 2);
                  const blob = new Blob([dataStr], {
                    type: "application/json",
                  });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement("a");
                  a.href = url;
                  a.download = `Evaluation_${result.studentInfo.nom.replace(
                    /\s+/g,
                    "_"
                  )}_${new Date().toISOString().split("T")[0]}.json`;
                  a.click();
                  URL.revokeObjectURL(url);
                }}
                className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-all duration-200 flex items-center gap-2"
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
                    d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"
                  />
                </svg>
                Exporter JSON
              </button>
              <button
                onClick={() => {
                  setIsStaffView(false);
                  setPassword("");
                }}
                className="px-6 py-3 bg-gray-600 text-white rounded-xl font-semibold hover:bg-gray-700 transition-all duration-200"
              >
                Fermer
              </button>
              <button
                onClick={() => {
                  if (
                    window.confirm(
                      "ATTENTION: Ceci va réinitialiser l'évaluation et permettre une nouvelle tentative. Êtes-vous sûr?"
                    )
                  ) {
                    localStorage.removeItem("cyber_assessment_lock");
                    localStorage.removeItem("cyber_assessment_result");
                    window.location.reload();
                  }
                }}
                className="px-6 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-all duration-200"
              >
                Réinitialiser (Admin)
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-800 flex items-center justify-center p-4">
      <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-12 max-w-md w-full text-center border border-white/20">
        <div className="mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <svg
              className="w-12 h-12 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-4">
            Merci d&apos;avoir complété l&apos;évaluation.
          </h1>
          <p className="text-gray-500 leading-relaxed">
            Votre évaluation a été soumise avec succès et enregistrée.
          </p>
        </div>

        <button
          onClick={() => setShowStaffModal(true)}
          className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
        >
          Accès personnel autorisé
        </button>

        <p className="text-xs text-gray-400 mt-6">
          Cette évaluation ne peut être tentée qu&apos;une seule fois.
        </p>
      </div>

      {/* Staff Password Modal */}
      {showStaffModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl p-8 max-w-sm w-full">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Staff Access
            </h2>
            <p className="text-gray-600 mb-6 text-sm">
              Enter the staff password to view assessment results.
            </p>

            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setPasswordError("");
              }}
              onKeyPress={(e) => e.key === "Enter" && handleStaffAccess()}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-2"
              placeholder="Password"
              autoFocus
            />

            {passwordError && (
              <p className="text-red-500 text-sm mb-4">{passwordError}</p>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowStaffModal(false);
                  setPassword("");
                  setPasswordError("");
                }}
                className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-400 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleStaffAccess}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Access
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
