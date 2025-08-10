import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ProgressCircle } from '@/components/ui/progress-circle';
import { Trophy, Target, Clock, BookOpen, TrendingUp, RotateCcw } from 'lucide-react';
import { QuizResult } from '@/types/quiz';
import { cn } from '@/lib/utils';

interface ResultsPanelProps {
  result: QuizResult;
  onRestart: () => void;
  onReview: () => void;
  className?: string;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({
  result,
  onRestart,
  onReview,
  className
}) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getPerformanceLevel = (percentage: number) => {
    if (percentage >= 90) return { label: 'Excelente', color: 'text-medical-success', bgColor: 'bg-medical-success' };
    if (percentage >= 80) return { label: 'Muito Bom', color: 'text-medical-success', bgColor: 'bg-medical-success' };
    if (percentage >= 70) return { label: 'Bom', color: 'text-medical-warning', bgColor: 'bg-medical-warning' };
    if (percentage >= 60) return { label: 'Regular', color: 'text-medical-warning', bgColor: 'bg-medical-warning' };
    return { label: 'Precisa Melhorar', color: 'text-medical-error', bgColor: 'bg-medical-error' };
  };

  const performance = getPerformanceLevel(result.percentage);
  const categoryResults = Object.entries(result.categories);

  return (
    <div className={cn('space-y-6', className)}>
      {/* Header with main results */}
      <Card className="bg-gradient-hero text-white border-0 shadow-glow">
        <CardHeader className="text-center pb-6">
          <div className="flex items-center justify-center mb-4">
            <Trophy className="w-12 h-12 text-medical-accent" />
          </div>
          <CardTitle className="text-3xl font-bold mb-2">
            Resultado Final
          </CardTitle>
          <div className="flex items-center justify-center gap-4">
            <ProgressCircle progress={result.percentage} size="lg">
              <div className="text-center">
                <div className="text-2xl font-bold">{result.percentage}%</div>
                <div className="text-xs opacity-80">{result.score}/{result.totalQuestions}</div>
              </div>
            </ProgressCircle>
          </div>
          <Badge className={cn('text-white text-lg px-4 py-1 mt-4', performance.bgColor)}>
            {performance.label}
          </Badge>
        </CardHeader>
      </Card>

      {/* Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-white shadow-soft border-0">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="p-3 bg-medical-primary/10 rounded-lg">
              <Target className="w-6 h-6 text-medical-primary" />
            </div>
            <div>
              <div className="text-2xl font-bold text-foreground">{result.score}</div>
              <div className="text-sm text-muted-foreground">Acertos</div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-soft border-0">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="p-3 bg-medical-secondary/10 rounded-lg">
              <Clock className="w-6 h-6 text-medical-secondary" />
            </div>
            <div>
              <div className="text-2xl font-bold text-foreground">{formatTime(result.timeSpent)}</div>
              <div className="text-sm text-muted-foreground">Tempo Total</div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-soft border-0">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="p-3 bg-medical-accent/10 rounded-lg">
              <BookOpen className="w-6 h-6 text-medical-accent" />
            </div>
            <div>
              <div className="text-2xl font-bold text-foreground">{result.totalQuestions}</div>
              <div className="text-sm text-muted-foreground">Questões</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Category Performance */}
      {categoryResults.length > 0 && (
        <Card className="bg-white shadow-soft border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-medical-primary" />
              Desempenho por Categoria
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {categoryResults.map(([category, stats]) => {
              const categoryPercentage = Math.round((stats.correct / stats.total) * 100);
              return (
                <div key={category} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-foreground">{category}</span>
                    <span className="text-sm text-muted-foreground">
                      {stats.correct}/{stats.total} ({categoryPercentage}%)
                    </span>
                  </div>
                  <Progress value={categoryPercentage} className="h-2" />
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Button
          onClick={onReview}
          variant="outline"
          className="flex-1 border-medical-primary text-medical-primary hover:bg-medical-primary hover:text-white"
        >
          Revisar Respostas
        </Button>
        <Button
          onClick={onRestart}
          className="flex-1 bg-gradient-primary hover:bg-gradient-to-r hover:from-medical-primary-dark hover:to-medical-primary text-white shadow-soft hover:shadow-glow transition-all duration-300"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Nova Tentativa
        </Button>
      </div>
    </div>
  );
};