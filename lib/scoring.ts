// Scoring logic for all question types
import { Question } from './assessment-data';
import { StudentAnswer } from './types';

export function scoreAnswer(question: Question, studentAnswer: string): { isCorrect: boolean; pointsEarned: number } {
  const answer = studentAnswer.trim();
  
  switch (question.type) {
    case 'mcq':
      const isCorrect = answer === question.correctAnswer;
      return {
        isCorrect,
        pointsEarned: isCorrect ? question.points : 0
      };
    
    case 'truefalse':
      const correctAnswer = typeof question.correctAnswer === 'string' ? question.correctAnswer : question.correctAnswer[0];
      const isCorrectTF = answer.toLowerCase() === correctAnswer.toLowerCase();
      return {
        isCorrect: isCorrectTF,
        pointsEarned: isCorrectTF ? question.points : 0
      };
    
    case 'written':
      return scoreWrittenAnswer(question, answer);
    
    case 'command':
      return scoreCommandAnswer(question, answer);
    
    default:
      return { isCorrect: false, pointsEarned: 0 };
  }
}

function scoreWrittenAnswer(question: Question, answer: string): { isCorrect: boolean; pointsEarned: number } {
  if (!answer || answer.length < 10) {
    return { isCorrect: false, pointsEarned: 0 };
  }
  
  const lowerAnswer = answer.toLowerCase();
  const keywords = question.keywords || [];
  
  // Count matching keywords
  const matchedKeywords = keywords.filter(keyword => 
    lowerAnswer.includes(keyword.toLowerCase())
  );
  
  // Award points based on keyword matches
  // Need at least 30% of keywords for partial credit
  const matchPercentage = matchedKeywords.length / Math.max(keywords.length, 1);
  
  if (matchPercentage >= 0.5) {
    // Good answer - full points
    return { isCorrect: true, pointsEarned: question.points };
  } else if (matchPercentage >= 0.3) {
    // Partial answer - half points
    return { isCorrect: false, pointsEarned: Math.floor(question.points / 2) };
  } else {
    // Insufficient answer
    return { isCorrect: false, pointsEarned: 0 };
  }
}

function scoreCommandAnswer(question: Question, answer: string): { isCorrect: boolean; pointsEarned: number } {
  const cleanAnswer = answer.trim().toLowerCase();
  const correctAnswers = Array.isArray(question.correctAnswer) 
    ? question.correctAnswer 
    : [question.correctAnswer];
  
  // Check for exact or close matches
  const isCorrect = correctAnswers.some(correct => 
    cleanAnswer === correct.toLowerCase() || 
    cleanAnswer.includes(correct.toLowerCase())
  );
  
  if (isCorrect) {
    return { isCorrect: true, pointsEarned: question.points };
  }
  
  // Check keywords for partial credit
  if (question.keywords) {
    const hasKeyword = question.keywords.some(keyword => 
      cleanAnswer.includes(keyword.toLowerCase())
    );
    
    if (hasKeyword) {
      return { isCorrect: false, pointsEarned: Math.floor(question.points / 2) };
    }
  }
  
  return { isCorrect: false, pointsEarned: 0 };
}

export function calculateFinalScore(questions: Question[], answers: { [questionId: number]: string }): {
  scoredAnswers: StudentAnswer[];
  totalScore: number;
  totalPoints: number;
  percentage: number;
} {
  const scoredAnswers: StudentAnswer[] = [];
  let totalScore = 0;
  let totalPoints = 0;
  
  questions.forEach(question => {
    const studentAnswer = answers[question.id] || '';
    const { isCorrect, pointsEarned } = scoreAnswer(question, studentAnswer);
    
    scoredAnswers.push({
      questionId: question.id,
      answer: studentAnswer,
      isCorrect,
      pointsEarned
    });
    
    totalScore += pointsEarned;
    totalPoints += question.points;
  });
  
  const percentage = totalPoints > 0 ? Math.round((totalScore / totalPoints) * 100) : 0;
  
  return {
    scoredAnswers,
    totalScore,
    totalPoints,
    percentage
  };
}
