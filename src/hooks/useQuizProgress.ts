import { useState, useEffect } from 'react';
import { QuizResult, UserProgress } from '@/types/quiz';

const STORAGE_KEY = 'simulaenf-progress';

export const useQuizProgress = () => {
  const [progress, setProgress] = useState<UserProgress>({
    totalQuizzes: 0,
    averageScore: 0,
    strongAreas: [],
    weakAreas: [],
    recentResults: [],
    streakDays: 0
  });

  const [quizHistory, setQuizHistory] = useState<Record<string, QuizResult[]>>({});

  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const data = JSON.parse(stored);
        setProgress(data.progress || progress);
        setQuizHistory(data.history || {});
      }
    } catch (error) {
      console.error('Error loading quiz progress:', error);
    }
  };

  const saveProgress = (newProgress: UserProgress, newHistory: Record<string, QuizResult[]>) => {
    try {
      const data = {
        progress: newProgress,
        history: newHistory
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      setProgress(newProgress);
      setQuizHistory(newHistory);
    } catch (error) {
      console.error('Error saving quiz progress:', error);
    }
  };

  const saveQuizResult = (result: QuizResult) => {
    const newHistory = { ...quizHistory };
    if (!newHistory[result.quizId]) {
      newHistory[result.quizId] = [];
    }
    newHistory[result.quizId].push(result);

    // Calculate new progress
    const allResults = Object.values(newHistory).flat();
    const totalQuizzes = allResults.length;
    const averageScore = totalQuizzes > 0 
      ? allResults.reduce((sum, r) => sum + r.percentage, 0) / totalQuizzes 
      : 0;

    // Analyze categories
    const categoryStats: Record<string, { total: number; correct: number }> = {};
    allResults.forEach(r => {
      Object.entries(r.categories).forEach(([category, stats]) => {
        if (!categoryStats[category]) {
          categoryStats[category] = { total: 0, correct: 0 };
        }
        categoryStats[category].total += stats.total;
        categoryStats[category].correct += stats.correct;
      });
    });

    const categoryPerformances = Object.entries(categoryStats).map(([category, stats]) => ({
      category,
      percentage: (stats.correct / stats.total) * 100
    }));

    const strongAreas = categoryPerformances
      .filter(c => c.percentage >= 80)
      .map(c => c.category);

    const weakAreas = categoryPerformances
      .filter(c => c.percentage < 60)
      .map(c => c.category);

    const recentResults = allResults
      .sort((a, b) => b.completedAt.getTime() - a.completedAt.getTime())
      .slice(0, 5);

    const newProgress: UserProgress = {
      totalQuizzes,
      averageScore: Math.round(averageScore),
      strongAreas,
      weakAreas,
      recentResults,
      streakDays: calculateStreak(allResults)
    };

    saveProgress(newProgress, newHistory);
  };

  const calculateStreak = (results: QuizResult[]): number => {
    if (results.length === 0) return 0;
    
    const sortedResults = results
      .sort((a, b) => b.completedAt.getTime() - a.completedAt.getTime());
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    let streak = 0;
    let currentDate = new Date(today);
    
    for (const result of sortedResults) {
      const resultDate = new Date(result.completedAt);
      resultDate.setHours(0, 0, 0, 0);
      
      if (resultDate.getTime() === currentDate.getTime()) {
        streak++;
        currentDate.setDate(currentDate.getDate() - 1);
      } else if (resultDate.getTime() < currentDate.getTime()) {
        break;
      }
    }
    
    return streak;
  };

  const getQuizProgress = (quizId: string) => {
    const results = quizHistory[quizId] || [];
    return {
      completed: results.length > 0,
      bestScore: results.length > 0 ? Math.max(...results.map(r => r.percentage)) : undefined,
      attempts: results.length
    };
  };

  const clearProgress = () => {
    localStorage.removeItem(STORAGE_KEY);
    setProgress({
      totalQuizzes: 0,
      averageScore: 0,
      strongAreas: [],
      weakAreas: [],
      recentResults: [],
      streakDays: 0
    });
    setQuizHistory({});
  };

  return {
    progress,
    quizHistory,
    saveQuizResult,
    getQuizProgress,
    clearProgress
  };
};