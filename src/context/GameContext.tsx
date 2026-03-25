import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import type { Question } from '../api/quizApi';
import type { SubmitResult } from '../api/quizApi';

export interface AnswerEntry {
  questionNumber: number;
  choice: string;
}

interface GameState {
  playerId: string;
  questions: Question[];
  answers: AnswerEntry[];
  result: SubmitResult | null;
}

interface GameContextValue extends GameState {
  setPlayerId: (id: string) => void;
  setQuestions: (questions: Question[]) => void;
  setAnswer: (questionNumber: number, choice: string) => void;
  setResult: (result: SubmitResult) => void;
  resetQuiz: () => void;
}

const initialState: GameState = {
  playerId: '',
  questions: [],
  answers: [],
  result: null,
};

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GameState>(initialState);

  const setPlayerId = useCallback((id: string) => {
    setState((s) => ({ ...s, playerId: id }));
  }, []);

  const setQuestions = useCallback((questions: Question[]) => {
    setState((s) => ({ ...s, questions, answers: [] }));
  }, []);

  const setAnswer = useCallback((questionNumber: number, choice: string) => {
    setState((s) => {
      const rest = s.answers.filter((a) => a.questionNumber !== questionNumber);
      return { ...s, answers: [...rest, { questionNumber, choice }] };
    });
  }, []);

  const setResult = useCallback((result: SubmitResult) => {
    setState((s) => ({ ...s, result }));
  }, []);

  const resetQuiz = useCallback(() => {
    setState((s) => ({ ...s, questions: [], answers: [], result: null }));
  }, []);

  const value: GameContextValue = {
    ...state,
    setPlayerId,
    setQuestions,
    setAnswer,
    setResult,
    resetQuiz,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
