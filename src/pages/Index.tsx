import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { QuizCard } from '@/components/quiz/QuizCard';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { ProgressCircle } from '@/components/ui/progress-circle';
import { quizzes } from '@/data/quizzes';
import { useQuizProgress } from '@/hooks/useQuizProgress';
import { 
  BookOpen, 
  Trophy, 
  Target, 
  TrendingUp, 
  Flame, 
  Clock,
  Stethoscope,
  GraduationCap,
  Heart
} from 'lucide-react';
import heroImage from '@/assets/hero-medical.jpg';

const Index = () => {
  const navigate = useNavigate();
  const { progress, getQuizProgress } = useQuizProgress();

  const handleStartQuiz = (quizId: string) => {
    navigate(`/quiz/${quizId}`);
  };

  const completedQuizzes = quizzes.filter(quiz => getQuizProgress(quiz.id).completed).length;
  const completionRate = quizzes.length > 0 ? Math.round((completedQuizzes / quizzes.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header/Navigation */}
      <header className="bg-white/80 backdrop-blur-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-primary rounded-lg">
                <Stethoscope className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">SimulaEnf</h1>
                <p className="text-sm text-muted-foreground">Enfermagem Obstétrica</p>
              </div>
            </div>
            <Badge variant="outline" className="text-medical-primary border-medical-primary">
              {progress.totalQuizzes} simulados realizados
            </Badge>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-95" />
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="relative max-w-7xl mx-auto text-center text-white">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
              Excelência em <span className="text-medical-accent">Enfermagem Obstétrica</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90 animate-fade-in">
              Prepare-se para concursos com nosso simulador completo, questões comentadas e acompanhamento de desempenho personalizado.
            </p>
            <div className="flex items-center justify-center gap-6 mb-8">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5" />
                <span>Questões Atualizadas</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5" />
                <span>Foco Humanizado</span>
              </div>
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                <span>Resultados Detalhados</span>
              </div>
            </div>
            <Button
              size="lg"
              className="bg-white text-medical-primary hover:bg-white/90 shadow-glow text-lg px-8 py-4 animate-pulse-glow"
              onClick={() => document.getElementById('simulados')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Começar Agora
            </Button>
          </div>
        </div>
      </section>

      {/* Dashboard Stats */}
      {progress.totalQuizzes > 0 && (
        <section className="py-12 px-6 bg-white/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-4">Seu Progresso</h2>
              <p className="text-muted-foreground">Acompanhe sua evolução e identifique áreas de melhoria</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatsCard
                title="Simulados Realizados"
                value={progress.totalQuizzes}
                icon={BookOpen}
                subtitle="Total de tentativas"
              />
              <StatsCard
                title="Média Geral"
                value={`${progress.averageScore}%`}
                icon={Trophy}
                subtitle="Desempenho médio"
              />
              <StatsCard
                title="Taxa de Conclusão"
                value={`${completionRate}%`}
                icon={Target}
                subtitle={`${completedQuizzes}/${quizzes.length} simulados`}
              />
              <StatsCard
                title="Sequência Atual"
                value={`${progress.streakDays} dias`}
                icon={Flame}
                subtitle="Estude todos os dias!"
              />
            </div>

            {/* Performance Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white shadow-soft border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-medical-success" />
                    Áreas Fortes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {progress.strongAreas.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {progress.strongAreas.map(area => (
                        <Badge key={area} className="bg-medical-success/10 text-medical-success">
                          {area}
                        </Badge>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">Continue estudando para identificar suas áreas fortes!</p>
                  )}
                </CardContent>
              </Card>

              <Card className="bg-white shadow-soft border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-medical-warning" />
                    Focar Estudos
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {progress.weakAreas.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {progress.weakAreas.map(area => (
                        <Badge key={area} variant="outline" className="border-medical-warning text-medical-warning">
                          {area}
                        </Badge>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">Excelente! Nenhuma área com necessidade de foco especial.</p>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}

      {/* Quiz Selection */}
      <section id="simulados" className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Simulados Disponíveis</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Escolha entre diferentes categorias e níveis de dificuldade para focar seus estudos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quizzes.map(quiz => (
              <QuizCard
                key={quiz.id}
                quiz={quiz}
                onStart={handleStartQuiz}
                userProgress={getQuizProgress(quiz.id)}
                className="animate-scale-in"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 bg-gradient-to-r from-medical-primary/5 to-medical-secondary/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Por que usar o SimulaEnf?</h2>
            <p className="text-lg text-muted-foreground">Características que fazem a diferença na sua preparação</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-white shadow-soft border-0 text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-medical-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-medical-primary" />
                </div>
                <CardTitle>Questões Comentadas</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Cada questão vem com explicação detalhada baseada em evidências científicas e legislação atualizada.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-soft border-0 text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-medical-secondary/10 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-medical-secondary" />
                </div>
                <CardTitle>Análise de Desempenho</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Acompanhe seu progresso com estatísticas detalhadas e identifique áreas que precisam de mais atenção.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-soft border-0 text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-medical-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-medical-accent" />
                </div>
                <CardTitle>Tempo Controlado</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Simule as condições reais de prova com cronômetro e aprenda a gerenciar seu tempo eficientemente.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-2 bg-medical-primary rounded-lg">
              <Stethoscope className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold">SimulaEnf</h3>
              <p className="text-sm text-gray-300">Sua preparação para a excelência</p>
            </div>
          </div>
          <p className="text-gray-400 text-sm">
            © 2024 SimulaEnf. Desenvolvido com foco na humanização e excelência em enfermagem obstétrica.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
