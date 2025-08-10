import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, Circle, Clock } from 'lucide-react';
import { Question } from '@/types/quiz';
import { cn } from '@/lib/utils';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  selectedAnswer?: number;
  onAnswerSelect: (optionIndex: number) => void;
  showResult?: boolean;
  isReview?: boolean;
  className?: string;
  timeSpent?: number;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  questionNumber,
  selectedAnswer,
  onAnswerSelect,
  showResult = false,
  isReview = false,
  className,
  timeSpent
}) => {
  const getOptionClass = (optionIndex: number) => {
    const baseClass = "flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 group";
    
    if (!showResult) {
      return cn(
        baseClass,
        selectedAnswer === optionIndex 
          ? "border-medical-primary bg-medical-primary/10 text-medical-primary" 
          : "border-border hover:border-medical-primary/50 hover:bg-medical-primary/5"
      );
    }

    // Show results mode
    if (optionIndex === question.answer) {
      return cn(baseClass, "border-medical-success bg-medical-success/10 text-medical-success");
    }
    
    if (selectedAnswer === optionIndex && optionIndex !== question.answer) {
      return cn(baseClass, "border-medical-error bg-medical-error/10 text-medical-error");
    }
    
    return cn(baseClass, "border-border opacity-50");
  };

  const getOptionIcon = (optionIndex: number) => {
    if (!showResult) {
      return selectedAnswer === optionIndex ? 
        <CheckCircle className="w-5 h-5" /> : 
        <Circle className="w-5 h-5" />;
    }

    if (optionIndex === question.answer) {
      return <CheckCircle className="w-5 h-5 text-medical-success" />;
    }
    
    if (selectedAnswer === optionIndex && optionIndex !== question.answer) {
      return <CheckCircle className="w-5 h-5 text-medical-error" />;
    }
    
    return <Circle className="w-5 h-5 opacity-50" />;
  };

  return (
    <Card className={cn('bg-white shadow-soft border-0', className)}>
      <CardHeader>
        <div className="flex items-center justify-between mb-4">
          <Badge variant="outline" className="text-medical-primary border-medical-primary">
            Questão {questionNumber}
          </Badge>
          {timeSpent && (
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{Math.round(timeSpent)}s</span>
            </div>
          )}
        </div>
        
        {question.category && (
          <Badge variant="secondary" className="w-fit mb-3">
            {question.category}
          </Badge>
        )}
        
        <CardTitle className="text-lg font-semibold leading-relaxed text-foreground">
          {question.question}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        {question.options.map((option, index) => (
          <div
            key={index}
            className={getOptionClass(index)}
            onClick={() => !showResult && onAnswerSelect(index)}
          >
            <div className="flex items-center gap-3 w-full">
              {getOptionIcon(index)}
              <span className="flex-1 text-left">{option}</span>
              <span className="text-sm font-semibold opacity-70">
                {String.fromCharCode(65 + index)}
              </span>
            </div>
          </div>
        ))}

        {showResult && (
          <div className="mt-6 p-4 bg-blue-50 border-l-4 border-medical-primary rounded-r-lg">
            <h4 className="font-semibold text-medical-primary mb-2">Explicação:</h4>
            <p className="text-sm text-gray-700 leading-relaxed">{question.explanation}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};