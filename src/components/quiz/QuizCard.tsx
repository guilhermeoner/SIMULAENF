import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, BookOpen, TrendingUp, Star } from 'lucide-react';
import { Quiz } from '@/types/quiz';
import { cn } from '@/lib/utils';

interface QuizCardProps {
  quiz: Quiz;
  onStart: (quizId: string) => void;
  className?: string;
  userProgress?: {
    completed: boolean;
    bestScore?: number;
    attempts: number;
  };
}

export const QuizCard: React.FC<QuizCardProps> = ({
  quiz,
  onStart,
  className,
  userProgress
}) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-medical-success text-white';
      case 'medium':
        return 'bg-medical-warning text-white';
      case 'hard':
        return 'bg-medical-error text-white';
      default:
        return 'bg-muted';
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'Fácil';
      case 'medium':
        return 'Médio';
      case 'hard':
        return 'Difícil';
      default:
        return difficulty;
    }
  };

  return (
    <Card className={cn(
      'group cursor-pointer transition-all duration-300 hover:shadow-elevated hover:-translate-y-1 bg-gradient-card border-0 relative overflow-hidden',
      className
    )}>
      <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
      
      <CardHeader className="relative">
        <div className="flex items-start justify-between mb-2">
          <Badge className={getDifficultyColor(quiz.difficulty)}>
            {getDifficultyLabel(quiz.difficulty)}
          </Badge>
          {userProgress?.completed && (
            <div className="flex items-center gap-1 text-medical-success">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm font-medium">{userProgress.bestScore}%</span>
            </div>
          )}
        </div>
        
        <CardTitle className="text-xl font-bold text-foreground group-hover:text-medical-primary transition-colors">
          {quiz.title}
        </CardTitle>
        
        <CardDescription className="text-muted-foreground leading-relaxed">
          {quiz.description}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="flex items-center justify-between mb-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <BookOpen className="w-4 h-4" />
              <span>{quiz.questions.length} questões</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{quiz.estimatedTime} min</span>
            </div>
          </div>
          
          {userProgress && userProgress.attempts > 0 && (
            <div className="flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              <span>{userProgress.attempts} tentativas</span>
            </div>
          )}
        </div>

        <Button 
          onClick={() => onStart(quiz.id)}
          className="w-full bg-gradient-primary hover:bg-gradient-to-r hover:from-medical-primary-dark hover:to-medical-primary text-white font-semibold py-3 shadow-soft hover:shadow-glow transition-all duration-300"
        >
          {userProgress?.completed ? 'Refazer' : 'Iniciar'} Simulado
        </Button>
      </CardContent>
    </Card>
  );
};