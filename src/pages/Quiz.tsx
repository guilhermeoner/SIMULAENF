import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { QuizHeader } from '@/components/quiz/QuizHeader';
import { QuestionCard } from '@/components/quiz/QuestionCard';
import { ResultsPanel } from '@/components/quiz/ResultsPanel';
import { quizzes } from '@/data/quizzes';
import { useTimer } from '@/hooks/useTimer';
import { useQuizProgress } from '@/hooks/useQuizProgress';
import { QuizResult, UserAnswer } from '@/types/quiz';
import { AlertTriangle, CheckCircle } from 'lucide-react';

const Quiz: React.FC = () => {
  const { quizId } = useParams<{ quizId: string }>();
  const navigate = useNavigate();
  const { time, start, stop } = useTimer();
  const { saveQuizResult } = useQuizProgress();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [result, setResult] = useState<QuizResult | null>(null);

  const quiz = quizzes.find(q => q.id === quizId);

  useEffect(() => {
    if (quiz) {
      start();
    }
  }, [quiz, start]);

  if (!quiz) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Alert className="max-w-md">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            Simulado não encontrado. Retorne à página inicial.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === quiz.questions.length - 1;
  const answeredQuestions = Object.keys(answers).length;
  const canFinish = answeredQuestions === quiz.questions.length;

  const handleAnswerSelect = (optionIndex: number) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: optionIndex
    }));
  };

  const handleNext = () => {
    if (!isLastQuestion) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleFinish = () => {
    stop();
    
    const userAnswers: UserAnswer[] = quiz.questions.map(question => ({
      questionId: question.id,
      selectedOption: answers[question.id] ?? -1,
      isCorrect: answers[question.id] === question.answer,
      timeSpent: time / quiz.questions.length // Approximate time per question
    }));

    const score = userAnswers.filter(answer => answer.isCorrect).length;
    const percentage = Math.round((score / quiz.questions.length) * 100);

    // Calculate category performance
    const categories: Record<string, { correct: number; total: number }> = {};
    quiz.questions.forEach((question, index) => {
      const category = question.category || 'Geral';
      if (!categories[category]) {
        categories[category] = { correct: 0, total: 0 };
      }
      categories[category].total++;
      if (userAnswers[index].isCorrect) {
        categories[category].correct++;
      }
    });

    const quizResult: QuizResult = {
      quizId: quiz.id,
      answers: userAnswers,
      score,
      totalQuestions: quiz.questions.length,
      percentage,
      timeSpent: time,
      completedAt: new Date(),
      categories
    };

    setResult(quizResult);
    saveQuizResult(quizResult);
    setShowResults(true);
  };

  const handleReview = () => {
    setShowReview(true);
    setCurrentQuestionIndex(0);
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentQuestionIndex(0);
    setShowResults(false);
    setShowReview(false);
    setResult(null);
    start();
  };

  const handleBack = () => {
    navigate('/');
  };

  if (showResults && result) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <ResultsPanel
            result={result}
            onRestart={handleRestart}
            onReview={handleReview}
          />
        </div>
      </div>
    );
  }

  if (showReview && result) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
        <QuizHeader
          quiz={quiz}
          currentQuestion={currentQuestionIndex + 1}
          totalQuestions={quiz.questions.length}
          timeElapsed={time}
          onBack={() => setShowReview(false)}
        />
        
        <div className="max-w-4xl mx-auto px-6 py-8">
          <QuestionCard
            question={currentQuestion}
            questionNumber={currentQuestionIndex + 1}
            selectedAnswer={answers[currentQuestion.id]}
            onAnswerSelect={handleAnswerSelect}
            showResult={true}
            isReview={true}
          />

          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
            >
              Anterior
            </Button>
            <Button
              onClick={handleNext}
              disabled={isLastQuestion}
            >
              Próxima
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <QuizHeader
        quiz={quiz}
        currentQuestion={currentQuestionIndex + 1}
        totalQuestions={quiz.questions.length}
        timeElapsed={time}
        onBack={handleBack}
      />
      
      <div className="max-w-4xl mx-auto px-6 py-8">
        <QuestionCard
          question={currentQuestion}
          questionNumber={currentQuestionIndex + 1}
          selectedAnswer={answers[currentQuestion.id]}
          onAnswerSelect={handleAnswerSelect}
        />

        {/* Progress indicator */}
        <div className="mt-6 flex items-center justify-center">
          <div className="flex space-x-2">
            {quiz.questions.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full transition-colors ${
                  answers[quiz.questions[index].id] !== undefined
                    ? 'bg-medical-primary'
                    : index === currentQuestionIndex
                    ? 'bg-medical-primary/50'
                    : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
          >
            Anterior
          </Button>
          
          <div className="flex gap-4">
            {!isLastQuestion ? (
              <Button onClick={handleNext}>
                Próxima
              </Button>
            ) : (
              <Button
                onClick={handleFinish}
                disabled={!canFinish}
                className="bg-gradient-primary hover:bg-gradient-to-r hover:from-medical-primary-dark hover:to-medical-primary text-white shadow-soft hover:shadow-glow transition-all duration-300"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Finalizar Simulado
              </Button>
            )}
          </div>
        </div>

        {/* Completion status */}
        {answeredQuestions < quiz.questions.length && (
          <Alert className="mt-6">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              Você respondeu {answeredQuestions} de {quiz.questions.length} questões.
              {!canFinish && ' Complete todas as questões para finalizar o simulado.'}
            </AlertDescription>
          </Alert>
        )}
      </div>
    </div>
  );
};

export default Quiz;