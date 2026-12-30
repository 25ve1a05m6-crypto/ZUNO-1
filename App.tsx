import { useCallback, useState } from 'react';
import { AchievementsPage } from './components/AchievementsPage';
import { AiTutorPage } from './components/ai/AiTutorPage';
import { TopicExplainerPage } from './components/ai/TopicExplainerPage';
import { CelebrationModal } from './components/CelebrationModal';
import { CurriculumPage } from './components/curriculum/CurriculumPage';
import { DisasterWorldPage } from './components/disaster/DisasterWorldPage';
import { Abacus3DPage } from './components/exam/Abacus3DPage';
import { ExamAnalysisPage } from './components/exam/ExamAnalysisPage';
import { MockTestPresetConfig } from './components/exam/ExamHistoryStore';
import { ExamPrepHubPage } from './components/exam/ExamPrepHubPage';
import { MockTestPage } from './components/exam/MockTestPage';
import { NewGamesHubPage } from './components/games/NewGamesHubPage';
import { HealthWorldPage } from './components/health/HealthWorldPage';
import { HomePage } from './components/HomePage';
import { HumanBodyLabPage } from './components/labs/HumanBodyLabPage';
import { ScienceLabPage } from './components/labs/ScienceLabPage';
import { Layout } from './components/Layout';
import { MathWorldPage } from './components/math/MathWorldPage';
import { QuizPage } from './components/quiz/QuizPage';
import { ReportsPage } from './components/reports/ReportsPage';
import { ChemicalReactionLabPage } from './components/science/ChemicalReactionLabPage';
import { CircuitBuilderPage } from './components/science/CircuitBuilderPage';
import { ElementMatchPage } from './components/science/ElementMatchPage';
import { GravitySimulatorPage } from './components/science/GravitySimulatorPage';
import { MoleculeBuilder3DPage } from './components/science/MoleculeBuilder3DPage';
import { NewtonMotionLabPage } from './components/science/NewtonMotionLabPage';
import { OpticsExplorerPage } from './components/science/OpticsExplorerPage';
import { PeriodicTableExplorerPage } from './components/science/PeriodicTableExplorerPage';
import { ScienceExplorerPage } from './components/science/ScienceExplorerPage';
import { WeatherWorldPage } from './components/weather/WeatherWorldPage';
import { BossBattleGame } from './components/zuno/games/BossBattleGame';
import { EscapeRoomGame } from './components/zuno/games/EscapeRoomGame';
import { FractionBuilderGame } from './components/zuno/games/FractionBuilderGame';
import { GeometryBuilderGame } from './components/zuno/games/GeometryBuilderGame';
import { MathMemoryMatchGame } from './components/zuno/games/MathMemoryMatchGame';
import { MathRacingGame } from './components/zuno/games/MathRacingGame';
import { MultiplicationMonsterGame } from './components/zuno/games/MultiplicationMonsterGame';
import { NumberBlastGame } from './components/zuno/games/NumberBlastGame';
import { TimeAttackGame } from './components/zuno/games/TimeAttackGame';
import { TreasureHuntGame } from './components/zuno/games/TreasureHuntGame';
import { MathUniversePage } from './components/zuno/MathUniversePage';
import { MultiplayerArenaPage } from './components/zuno/MultiplayerArenaPage';
import { SuperGamesHubPage } from './components/zuno/SuperGamesHubPage';
import { ZunoLoadingScreen } from './components/zuno/ZunoLoadingScreen';
import { ZunoRewardsPage } from './components/zuno/ZunoRewardsPage';
import { AutoTranslateProvider } from './components/i18n/AutoTranslateProvider';
import { ProgressProvider, useProgress } from './context/ProgressContext';
import { SettingsProvider } from './context/SettingsContext';
import { MockTestAttempt, RouteId, WorldId } from './types';

function ZunoApp() {
  const { celebration, clearCelebration } = useProgress();
  const [route, setRoute] = useState<RouteId>('home');
  const [selectedGame, setSelectedGame] = useState<string | undefined>(undefined);
  const [tutorSeed, setTutorSeed] = useState<{ prompt: string; topic?: string } | null>(null);
  const [mockPreset, setMockPreset] = useState<MockTestPresetConfig | null>(null);
  const [latestAttempt, setLatestAttempt] = useState<MockTestAttempt | null>(null);
  const [explainerSeed, setExplainerSeed] = useState<string | undefined>(undefined);

  const handleOpenWorld = useCallback((world: WorldId, gameId?: string) => {
    setSelectedGame(gameId);
    setRoute(world);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigate = useCallback((next: RouteId) => {
    setSelectedGame(undefined);
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleAskTutor = useCallback((prompt: string, contextTopic?: string) => {
    setTutorSeed({ prompt, topic: contextTopic });
    setRoute('tutor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleConsumePrompt = useCallback(() => {
    setTutorSeed(null);
  }, []);

  const backToSuperGames = () => handleNavigate('super-games');

  return (
    <>
      <ZunoLoadingScreen />
      <Layout route={route} onNavigate={handleNavigate}>
        {route === 'home' && (
          <HomePage onOpenWorld={handleOpenWorld} onNavigate={handleNavigate} />
        )}
        {route === 'math-universe' && (
          <MathUniversePage onNavigate={handleNavigate} onAskTutor={handleAskTutor} />
        )}
        {route === 'super-games' && (
          <SuperGamesHubPage onNavigate={handleNavigate} />
        )}
        {route === 'game-boss' && (
          <BossBattleGame onBack={backToSuperGames} onAskTutor={handleAskTutor} />
        )}
        {route === 'game-racing' && (
          <MathRacingGame onBack={backToSuperGames} onAskTutor={handleAskTutor} />
        )}
        {route === 'game-treasure' && (
          <TreasureHuntGame onBack={backToSuperGames} onAskTutor={handleAskTutor} />
        )}
        {route === 'game-escape' && (
          <EscapeRoomGame onBack={backToSuperGames} onAskTutor={handleAskTutor} />
        )}
        {route === 'game-time-attack' && (
          <TimeAttackGame onBack={backToSuperGames} onAskTutor={handleAskTutor} />
        )}
        {route === 'game-number-blast' && (
          <NumberBlastGame onBack={backToSuperGames} onAskTutor={handleAskTutor} />
        )}
        {route === 'game-fraction-builder' && (
          <FractionBuilderGame onBack={backToSuperGames} onAskTutor={handleAskTutor} />
        )}
        {route === 'game-mult-monster' && (
          <MultiplicationMonsterGame onBack={backToSuperGames} onAskTutor={handleAskTutor} />
        )}
        {route === 'game-geometry-builder' && (
          <GeometryBuilderGame onBack={backToSuperGames} onAskTutor={handleAskTutor} />
        )}
        {route === 'game-memory-match' && (
          <MathMemoryMatchGame onBack={backToSuperGames} onAskTutor={handleAskTutor} />
        )}
        {route === 'multiplayer' && (
          <MultiplayerArenaPage
            onBack={() => handleNavigate('home')}
            onAskTutor={handleAskTutor}
          />
        )}
        {route === 'rewards' && <ZunoRewardsPage onNavigate={handleNavigate} />}
        {route === 'tutor' && (
          <AiTutorPage
            initialPrompt={tutorSeed?.prompt}
            contextTopic={tutorSeed?.topic}
            onConsumePrompt={handleConsumePrompt}
            onOpenExplainer={() => handleNavigate('topic-explainer')}
          />
        )}
        {route === 'topic-explainer' && (
          <TopicExplainerPage
            initialTopic={explainerSeed}
            onConsumeTopic={() => setExplainerSeed(undefined)}
          />
        )}
        {route === 'exam-prep' && (
          <ExamPrepHubPage
            onNavigate={handleNavigate}
            onStartMockTest={(preset) => {
              setMockPreset(preset);
              handleNavigate('mock-tests');
            }}
            onExplainTopic={(topic) => {
              setExplainerSeed(topic);
              handleNavigate('topic-explainer');
            }}
          />
        )}
        {route === 'mock-tests' && (
          <MockTestPage
            preset={mockPreset}
            onConsumePreset={() => setMockPreset(null)}
            onFinished={(attempt) => {
              setLatestAttempt(attempt);
              handleNavigate('exam-analysis');
            }}
            onBack={() => handleNavigate('exam-prep')}
          />
        )}
        {route === 'exam-analysis' && (
          <ExamAnalysisPage
            initialAttempt={latestAttempt}
            onStartRecommended={(preset) => {
              setMockPreset(preset);
              handleNavigate('mock-tests');
            }}
            onBack={() => handleNavigate('exam-prep')}
          />
        )}
        {route === 'abacus-3d' && <Abacus3DPage onBack={() => handleNavigate('exam-prep')} />}
        {route === 'quiz' && <QuizPage />}
        {route === 'curriculum' && (
          <CurriculumPage onAskTutor={handleAskTutor} onNavigate={handleNavigate} />
        )}
        {route === 'human-body' && <HumanBodyLabPage onAskTutor={handleAskTutor} />}
        {route === 'science-lab' && <ScienceLabPage onAskTutor={handleAskTutor} />}
        {route === 'science-explorer' && (
          <ScienceExplorerPage onNavigate={handleNavigate} onAskTutor={handleAskTutor} />
        )}
        {route === 'gravity-sim' && (
          <GravitySimulatorPage
            onBack={() => handleNavigate('science-explorer')}
            onAskTutor={handleAskTutor}
          />
        )}
        {route === 'circuit-builder' && (
          <CircuitBuilderPage
            onBack={() => handleNavigate('science-explorer')}
            onAskTutor={handleAskTutor}
          />
        )}
        {route === 'newton-lab' && (
          <NewtonMotionLabPage
            onBack={() => handleNavigate('science-explorer')}
            onAskTutor={handleAskTutor}
          />
        )}
        {route === 'optics-explorer' && (
          <OpticsExplorerPage
            onBack={() => handleNavigate('science-explorer')}
            onAskTutor={handleAskTutor}
          />
        )}
        {route === 'periodic-explorer' && (
          <PeriodicTableExplorerPage
            onBack={() => handleNavigate('science-explorer')}
            onAskTutor={handleAskTutor}
          />
        )}
        {route === 'molecule-3d' && (
          <MoleculeBuilder3DPage
            onBack={() => handleNavigate('science-explorer')}
            onAskTutor={handleAskTutor}
          />
        )}
        {route === 'reaction-lab' && (
          <ChemicalReactionLabPage
            onBack={() => handleNavigate('science-explorer')}
            onAskTutor={handleAskTutor}
          />
        )}
        {route === 'element-match' && (
          <ElementMatchPage
            onBack={() => handleNavigate('science-explorer')}
            onAskTutor={handleAskTutor}
          />
        )}
        {route === 'games' && (
          <NewGamesHubPage onNavigate={handleNavigate} onAskTutor={handleAskTutor} />
        )}
        {route === 'reports' && <ReportsPage onNavigate={handleNavigate} />}
        {route === 'math' && <MathWorldPage initialGame={selectedGame} />}
        {route === 'health' && <HealthWorldPage initialGame={selectedGame} />}
        {route === 'weather' && <WeatherWorldPage initialGame={selectedGame} />}
        {route === 'disaster' && <DisasterWorldPage />}
        {route === 'achievements' && <AchievementsPage onOpenWorld={handleOpenWorld} />}

        <CelebrationModal data={celebration} onClose={clearCelebration} />
      </Layout>
    </>
  );
}

export default function App() {
  return (
    <SettingsProvider>
      <ProgressProvider>
        <AutoTranslateProvider>
          <ZunoApp />
        </AutoTranslateProvider>
      </ProgressProvider>
    </SettingsProvider>
  );
}
