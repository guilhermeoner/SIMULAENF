import React from 'react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, Clock, BookOpen } from 'lucide-react';
import { Quiz } from '@/types/quiz';

interface QuizHeaderProps {
  quiz: Quiz;
  currentQuestion: number;
  totalQuestions: number;
  timeElapsed: number;
  onBack: () => void;
}

export const QuizHeader: React.FC<QuizHeaderProps> = ({
  quiz,
  currentQuestion,
  totalQuestions,
  timeElapsed,
  onBack
}) => {
  const progress = (currentQuestion / totalQuestions) * 100;
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white border-b shadow-sm sticky top-0 z-10">
      <div className="max-w-4xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <Button
            variant="ghost"
            onClick={onBack}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </Button>
          
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <BookOpen className="w-4 h-4" />
              <span>{currentQuestion} de {totalQuestions}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{formatTime(timeElapsed)}</span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-foreground">{quiz.title}</h1>
            <span className="text-sm text-muted-foreground">
              {Math.round(progress)}% completo
            </span>
          </div>
          <Progress 
            value={progress} 
            className="h-2 bg-muted"
          />
        </div>
      </div>
    </div>
  );
};