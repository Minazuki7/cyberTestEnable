import { AssessmentResult } from './types';
import { ASSESSMENT_QUESTIONS, Question, QUESTION_THEMES } from './assessment-data';
import jsPDF from 'jspdf';

// Group questions by theme for results
function groupQuestionsByTheme(questions: Question[]): Record<string, Question[]> {
  const grouped: Record<string, Question[]> = {};
  
  for (const theme of Object.keys(QUESTION_THEMES)) {
    grouped[theme] = [];
  }
  
  questions.forEach(q => {
    if (q.theme && grouped[q.theme]) {
      grouped[q.theme].push(q);
    }
  });
  
  return grouped;
}

// Calculate score by theme
export function calculateThemeScores(result: AssessmentResult): Record<string, { earned: number; total: number; percentage: number }> {
  const themeScores: Record<string, { earned: number; total: number; percentage: number }> = {};
  
  for (const theme of Object.keys(QUESTION_THEMES)) {
    themeScores[theme] = { earned: 0, total: 0, percentage: 0 };
  }
  
  ASSESSMENT_QUESTIONS.forEach(question => {
    const studentAnswer = result.answers.find(a => a.questionId === question.id);
    const theme = question.theme || 'other';
    
    if (themeScores[theme]) {
      themeScores[theme].total += question.points;
      themeScores[theme].earned += studentAnswer?.pointsEarned || 0;
    }
  });
  
  // Calculate percentages
  for (const theme of Object.keys(themeScores)) {
    const { earned, total } = themeScores[theme];
    themeScores[theme].percentage = total > 0 ? Math.round((earned / total) * 100) : 0;
  }
  
  return themeScores;
}

export function generatePDF(result: AssessmentResult): void {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 15;
  let yPos = 20;
  
  // Helper to add new page if needed
  const checkNewPage = (requiredSpace: number = 30) => {
    if (yPos > 270 - requiredSpace) {
      doc.addPage();
      yPos = 20;
    }
  };
  
  // Title
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(41, 128, 185);
  doc.text('EVALUATION IT & CYBERSECURITE', pageWidth / 2, yPos, { align: 'center' });
  yPos += 8;
  doc.setFontSize(12);
  doc.setTextColor(100, 100, 100);
  doc.text('Fondements de l\'IT pour la Cybersecurite', pageWidth / 2, yPos, { align: 'center' });
  yPos += 15;
  
  // Student Information Box
  doc.setDrawColor(41, 128, 185);
  doc.setFillColor(240, 248, 255);
  doc.roundedRect(margin, yPos, pageWidth - 2 * margin, 35, 3, 3, 'FD');
  
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(0, 0, 0);
  yPos += 8;
  doc.text(`Nom: ${result.studentInfo.nom}`, margin + 5, yPos);
  doc.text(`Email: ${result.studentInfo.email}`, pageWidth / 2, yPos);
  yPos += 7;
  doc.text(`Age: ${result.studentInfo.age} ans`, margin + 5, yPos);
  doc.text(`Date: ${new Date(result.endTime).toLocaleString('fr-FR')}`, pageWidth / 2, yPos);
  yPos += 7;
  doc.text(`Duree: ${Math.floor(result.duration / 60)}min ${result.duration % 60}s`, margin + 5, yPos);
  doc.text(`Soumission: ${result.submissionType === 'manual' ? 'Manuelle' : result.submissionType === 'timeout' ? 'Temps ecoule' : 'Violation'}`, pageWidth / 2, yPos);
  yPos += 18;
  
  // Overall Score Box
  const scoreColor = result.percentage >= 70 ? [34, 139, 34] : result.percentage >= 50 ? [255, 165, 0] : [220, 20, 60];
  doc.setDrawColor(scoreColor[0], scoreColor[1], scoreColor[2]);
  doc.setFillColor(scoreColor[0], scoreColor[1], scoreColor[2]);
  doc.roundedRect(margin, yPos, pageWidth - 2 * margin, 20, 3, 3, 'FD');
  
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text(`SCORE GLOBAL: ${result.percentage}% (${result.score}/${result.totalPoints} points)`, pageWidth / 2, yPos + 13, { align: 'center' });
  yPos += 28;
  
  // Violations
  if (result.violations.length > 0) {
    doc.setFillColor(255, 230, 230);
    doc.setDrawColor(220, 20, 60);
    doc.roundedRect(margin, yPos, pageWidth - 2 * margin, 8 + result.violations.length * 6, 3, 3, 'FD');
    
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(220, 20, 60);
    yPos += 6;
    doc.text(`VIOLATIONS DETECTEES: ${result.violations.length}`, margin + 5, yPos);
    yPos += 5;
    
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    result.violations.forEach((v) => {
      doc.text(`- ${v.type}: ${v.description} (${new Date(v.timestamp).toLocaleTimeString('fr-FR')})`, margin + 8, yPos);
      yPos += 5;
    });
    yPos += 8;
  }
  
  // Theme Scores
  const themeScores = calculateThemeScores(result);
  
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(41, 128, 185);
  doc.text('SCORES PAR THEME', margin, yPos);
  yPos += 8;
  
  Object.entries(QUESTION_THEMES).forEach(([themeKey, themeName]) => {
    const score = themeScores[themeKey];
    if (score.total > 0) {
      checkNewPage(10);
      
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(0, 0, 0);
      doc.text(`${themeName}:`, margin + 2, yPos);
      
      // Progress bar
      const barWidth = 60;
      const barX = 90;
      doc.setDrawColor(200, 200, 200);
      doc.setFillColor(230, 230, 230);
      doc.roundedRect(barX, yPos - 4, barWidth, 5, 1, 1, 'FD');
      
      const fillWidth = (score.percentage / 100) * barWidth;
      const barColor = score.percentage >= 70 ? [34, 139, 34] : score.percentage >= 50 ? [255, 165, 0] : [220, 20, 60];
      doc.setFillColor(barColor[0], barColor[1], barColor[2]);
      if (fillWidth > 0) {
        doc.roundedRect(barX, yPos - 4, fillWidth, 5, 1, 1, 'F');
      }
      
      doc.text(`${score.percentage}% (${score.earned}/${score.total})`, barX + barWidth + 5, yPos);
      yPos += 8;
    }
  });
  yPos += 5;
  
  // Questions and Answers grouped by theme
  const groupedQuestions = groupQuestionsByTheme(ASSESSMENT_QUESTIONS);
  
  Object.entries(QUESTION_THEMES).forEach(([themeKey, themeName]) => {
    const questions = groupedQuestions[themeKey];
    if (!questions || questions.length === 0) return;
    
    checkNewPage(25);
    
    // Theme header
    doc.setFillColor(41, 128, 185);
    doc.roundedRect(margin, yPos, pageWidth - 2 * margin, 8, 2, 2, 'F');
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(255, 255, 255);
    doc.text(themeName.toUpperCase(), margin + 5, yPos + 6);
    yPos += 12;
    
    questions.forEach((question, idx) => {
      checkNewPage(35);
      
      const studentAnswer = result.answers.find(a => a.questionId === question.id);
      const answer = studentAnswer?.answer || 'Pas de reponse';
      const isCorrect = studentAnswer?.isCorrect || false;
      const pointsEarned = studentAnswer?.pointsEarned || 0;
      
      // Question box
      const boxColor = isCorrect ? [230, 255, 230] : [255, 240, 240];
      doc.setFillColor(boxColor[0], boxColor[1], boxColor[2]);
      doc.setDrawColor(isCorrect ? 34 : 220, isCorrect ? 139 : 20, isCorrect ? 34 : 60);
      
      // Estimate box height
      const questionLines = doc.splitTextToSize(question.question, pageWidth - 2 * margin - 20);
      const answerLines = doc.splitTextToSize(`Reponse: ${answer}`, pageWidth - 2 * margin - 20);
      const correctLines = doc.splitTextToSize(`Correct: ${Array.isArray(question.correctAnswer) ? question.correctAnswer.join(' / ') : question.correctAnswer}`, pageWidth - 2 * margin - 20);
      const boxHeight = 12 + questionLines.length * 5 + answerLines.length * 4 + correctLines.length * 4;
      
      checkNewPage(boxHeight + 5);
      
      doc.roundedRect(margin, yPos, pageWidth - 2 * margin, boxHeight, 2, 2, 'FD');
      
      // Question number and points
      doc.setFontSize(9);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(0, 0, 0);
      yPos += 5;
      doc.text(`Q${idx + 1} (${question.type.toUpperCase()})`, margin + 3, yPos);
      doc.text(`${pointsEarned}/${question.points} pts`, pageWidth - margin - 20, yPos);
      yPos += 5;
      
      // Question text
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      questionLines.forEach((line: string) => {
        doc.text(line, margin + 5, yPos);
        yPos += 4;
      });
      yPos += 2;
      
      // Student answer
      doc.setFontSize(8);
      doc.setTextColor(isCorrect ? 34 : 180, isCorrect ? 139 : 0, isCorrect ? 34 : 0);
      answerLines.forEach((line: string) => {
        doc.text(line, margin + 5, yPos);
        yPos += 4;
      });
      
      // Correct answer
      doc.setTextColor(0, 100, 0);
      correctLines.forEach((line: string) => {
        doc.text(line, margin + 5, yPos);
        yPos += 4;
      });
      
      yPos += 5;
    });
    
    yPos += 5;
  });
  
  // Footer on all pages
  const pageCount = doc.internal.pages.length - 1;
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(128, 128, 128);
    doc.text(
      `Page ${i}/${pageCount} - Genere le ${new Date().toLocaleString('fr-FR')} - CONFIDENTIEL`,
      pageWidth / 2,
      290,
      { align: 'center' }
    );
  }
  
  // Download PDF
  const fileName = `Evaluation_${result.studentInfo.nom.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`;
  doc.save(fileName);
}
