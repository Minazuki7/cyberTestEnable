"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  StudentInfo,
  AssessmentState,
  Violation,
  AssessmentResult,
} from "@/lib/types";
import {
  ASSESSMENT_QUESTIONS,
  ASSESSMENT_DURATION_MINUTES,
  STAFF_PASSWORD,
  TOTAL_POINTS,
  shuffleQuestions,
  Question,
} from "@/lib/assessment-data";
import { calculateFinalScore } from "@/lib/scoring";
import { generatePDF } from "@/lib/pdf-generator";
import StudentInfoForm from "./StudentInfoForm";
import AssessmentInterface from "./AssessmentInterface";
import CompletionScreen from "./CompletionScreen";

const STORAGE_KEY = "cyber_assessment_lock";
const RESULT_STORAGE_KEY = "cyber_assessment_result";

// Load saved result from localStorage
const getSavedResult = (): AssessmentResult | null => {
  if (typeof window === "undefined") return null;
  try {
    const saved = localStorage.getItem(RESULT_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Convert date strings back to Date objects
      parsed.startTime = new Date(parsed.startTime);
      parsed.endTime = new Date(parsed.endTime);
      parsed.violations = parsed.violations.map((v: Violation) => ({
        ...v,
        timestamp: new Date(v.timestamp),
      }));
      return parsed;
    }
  } catch (e) {
    console.error("Failed to load saved result:", e);
  }
  return null;
};

// Check localStorage before initial state
const getInitialState = (): AssessmentState => {
  // This runs on client side only during hydration
  if (typeof window !== "undefined") {
    const locked = localStorage.getItem(STORAGE_KEY);
    if (locked === "true") {
      return {
        phase: "completed",
        studentInfo: null,
        currentQuestionIndex: 0,
        answers: {},
        startTime: null,
        timeRemaining: ASSESSMENT_DURATION_MINUTES * 60,
        violations: [],
        isLocked: true,
        hasViolation: false,
      };
    }
  }
  return {
    phase: "identification",
    studentInfo: null,
    currentQuestionIndex: 0,
    answers: {},
    startTime: null,
    timeRemaining: ASSESSMENT_DURATION_MINUTES * 60,
    violations: [],
    isLocked: false,
    hasViolation: false,
  };
};

export default function AssessmentSystem() {
  const [state, setState] = useState<AssessmentState>(() => getInitialState());
  // Store shuffled questions for this student's session
  const [shuffledQuestions, setShuffledQuestions] = useState<Question[]>([]);

  // Initialize result from localStorage if available
  const [result, setResult] = useState<AssessmentResult | null>(() =>
    getSavedResult()
  );
  const isFullscreenRef = useRef(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const submittedRef = useRef(false);
  const [isClient, setIsClient] = useState(false);

  // Mark component as hydrated (safe one-time effect)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsClient(true);
  }, []);

  // Request fullscreen mode
  const requestFullscreen = useCallback(() => {
    const elem = document.documentElement;
    if (elem.requestFullscreen) {
      elem.requestFullscreen().catch((err) => {
        console.error("Fullscreen error:", err);
      });
    }
  }, []);

  // Handle submit function using useCallback
  const handleSubmit = useCallback(
    (submissionType: "manual" | "timeout" | "violation") => {
      if (submittedRef.current) return;
      submittedRef.current = true;

      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }

      // Exit fullscreen
      if (document.fullscreenElement) {
        document.exitFullscreen();
      }

      setState((currentState) => {
        // Calculate score
        const { scoredAnswers, totalScore, percentage } = calculateFinalScore(
          ASSESSMENT_QUESTIONS,
          currentState.answers
        );

        const assessmentResult: AssessmentResult = {
          studentInfo: currentState.studentInfo!,
          answers: scoredAnswers,
          score: totalScore,
          totalPoints: TOTAL_POINTS,
          percentage,
          startTime: currentState.startTime!,
          endTime: new Date(),
          duration:
            ASSESSMENT_DURATION_MINUTES * 60 - currentState.timeRemaining,
          violations: currentState.violations,
          submissionType,
        };

        // Lock assessment AND save full result to localStorage
        localStorage.setItem(STORAGE_KEY, "true");
        localStorage.setItem(
          RESULT_STORAGE_KEY,
          JSON.stringify(assessmentResult)
        );

        // Generate PDF
        setTimeout(() => {
          generatePDF(assessmentResult);
        }, 500);

        setResult(assessmentResult);

        return {
          ...currentState,
          phase: "completed",
          isLocked: true,
        };
      });
    },
    []
  );

  // Add violation function
  const addViolation = useCallback(
    (type: Violation["type"], description: string) => {
      const violation: Violation = {
        type,
        timestamp: new Date(),
        description,
      };
      setState((prev) => ({
        ...prev,
        violations: [...prev.violations, violation],
        hasViolation: true,
      }));
    },
    []
  );

  // Start assessment
  const handleStartAssessment = useCallback(
    (info: StudentInfo) => {
      // Shuffle questions for this student's unique session
      const randomizedQuestions = shuffleQuestions([...ASSESSMENT_QUESTIONS]);
      setShuffledQuestions(randomizedQuestions);

      setState((prev) => ({
        ...prev,
        phase: "assessment",
        studentInfo: info,
        startTime: new Date(),
      }));

      requestFullscreen();
    },
    [requestFullscreen]
  );

  // Handle answer change
  const handleAnswerChange = useCallback(
    (questionId: number, answer: string) => {
      setState((prev) => ({
        ...prev,
        answers: { ...prev.answers, [questionId]: answer },
      }));
    },
    []
  );

  // Setup anti-cheat measures when assessment starts
  useEffect(() => {
    if (state.phase !== "assessment") return;

    // Start timer with robust Windows optimization
    let lastUpdateTime = Date.now();
    let missedUpdates = 0;

    timerRef.current = setInterval(() => {
      const now = Date.now();
      const elapsed = now - lastUpdateTime;

      // Skip if called too early (< 950ms) - prevents double updates
      if (elapsed < 950) return;

      // Reset missed updates counter
      if (elapsed < 1100) {
        missedUpdates = 0;
      } else {
        missedUpdates++;
        // If we missed 3+ updates, something is wrong - clear and restart
        if (missedUpdates >= 3) {
          console.warn("Timer drift detected, compensating...");
          missedUpdates = 0;
        }
      }

      lastUpdateTime = now;

      setState((prev) => {
        const newTime = prev.timeRemaining - 1;
        if (newTime <= 0) {
          if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
          }
          setTimeout(() => handleSubmit("timeout"), 0);
          return prev;
        }
        return { ...prev, timeRemaining: newTime };
      });
    }, 1000);

    // Fullscreen change detection
    const handleFullscreenChange = () => {
      isFullscreenRef.current = !!document.fullscreenElement;

      if (!document.fullscreenElement && !submittedRef.current) {
        addViolation("fullscreen-exit", "Sortie du mode plein écran");
        handleSubmit("violation");
      }
    };

    // Tab visibility detection
    const handleVisibilityChange = () => {
      if (document.hidden && !submittedRef.current) {
        addViolation("tab-switch", "Changement d'onglet détecté");
        handleSubmit("violation");
      }
    };

    // Focus loss detection
    const handleBlur = () => {
      if (!submittedRef.current) {
        addViolation("focus-loss", "Perte de focus de la fenêtre");
        handleSubmit("violation");
      }
    };

    // Prevent page refresh
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!submittedRef.current) {
        e.preventDefault();
        e.returnValue = "";
      }
    };

    // Prevent context menu
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    // Prevent keyboard shortcuts
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "F5" ||
        (e.ctrlKey &&
          (e.key === "r" || e.key === "R" || e.key === "w" || e.key === "W")) ||
        (e.altKey && e.key === "F4") ||
        (e.ctrlKey &&
          e.shiftKey &&
          (e.key === "i" || e.key === "I" || e.key === "j" || e.key === "J"))
      ) {
        e.preventDefault();
        if (!submittedRef.current) {
          addViolation("navigation", "Tentative de raccourci clavier interdit");
        }
      }
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("blur", handleBlur);
    window.addEventListener("beforeunload", handleBeforeUnload);
    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("blur", handleBlur);
      window.removeEventListener("beforeunload", handleBeforeUnload);
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [state.phase, handleSubmit, addViolation]);

  // Loading state during hydration
  if (!isClient) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-800 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-lg font-medium">Chargement...</p>
        </div>
      </div>
    );
  }

  if (state.isLocked && state.phase === "completed") {
    return <CompletionScreen result={result} staffPassword={STAFF_PASSWORD} />;
  }

  if (state.phase === "identification") {
    return <StudentInfoForm onSubmit={handleStartAssessment} />;
  }

  if (state.phase === "assessment") {
    return (
      <AssessmentInterface
        questions={shuffledQuestions}
        currentIndex={state.currentQuestionIndex}
        answers={state.answers}
        timeRemaining={state.timeRemaining}
        onAnswerChange={handleAnswerChange}
        onNext={() =>
          setState((prev) => ({
            ...prev,
            currentQuestionIndex: prev.currentQuestionIndex + 1,
          }))
        }
        onPrevious={() =>
          setState((prev) => ({
            ...prev,
            currentQuestionIndex: prev.currentQuestionIndex - 1,
          }))
        }
        onGoToQuestion={(index: number) =>
          setState((prev) => ({ ...prev, currentQuestionIndex: index }))
        }
        onSubmit={() => handleSubmit("manual")}
      />
    );
  }

  return null;
}
