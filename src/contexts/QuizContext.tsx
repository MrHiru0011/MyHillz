import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

interface QuizState {
  currentQuestion: number;
  answers: Record<number, number>;
  timeLeft: number;
  isActive: boolean;
  score: number;
  totalQuestions: number;
  flaggedQuestions: number[];
}

interface QuizContextType {
  quiz: QuizState;
  startQuiz: (totalQuestions: number, timeLimit: number) => void;
  answerQuestion: (questionId: number, optionIndex: number) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  flagQuestion: (questionId: number) => void;
  finishQuiz: () => void;
  resetQuiz: () => void;
}

const initialState: QuizState = {
  currentQuestion: 0,
  answers: {},
  timeLeft: 0,
  isActive: false,
  score: 0,
  totalQuestions: 0,
  flaggedQuestions: [],
};

const QuizContext = createContext<QuizContextType | undefined>(undefined);

export function QuizProvider({ children }: { children: ReactNode }) {
  const [quiz, setQuiz] = useState<QuizState>(initialState);

  const startQuiz = useCallback((totalQuestions: number, timeLimit: number) => {
    setQuiz({
      ...initialState,
      totalQuestions,
      timeLeft: timeLimit,
      isActive: true,
    });
  }, []);

  const answerQuestion = useCallback((questionId: number, optionIndex: number) => {
    setQuiz(prev => ({
      ...prev,
      answers: { ...prev.answers, [questionId]: optionIndex },
    }));
  }, []);

  const nextQuestion = useCallback(() => {
    setQuiz(prev => ({
      ...prev,
      currentQuestion: Math.min(prev.currentQuestion + 1, prev.totalQuestions - 1),
    }));
  }, []);

  const prevQuestion = useCallback(() => {
    setQuiz(prev => ({
      ...prev,
      currentQuestion: Math.max(prev.currentQuestion - 1, 0),
    }));
  }, []);

  const flagQuestion = useCallback((questionId: number) => {
    setQuiz(prev => ({
      ...prev,
      flaggedQuestions: prev.flaggedQuestions.includes(questionId)
        ? prev.flaggedQuestions.filter(id => id !== questionId)
        : [...prev.flaggedQuestions, questionId],
    }));
  }, []);

  const finishQuiz = useCallback(() => {
    setQuiz(prev => ({
      ...prev,
      isActive: false,
    }));
  }, []);

  const resetQuiz = useCallback(() => {
    setQuiz(initialState);
  }, []);

  return (
    <QuizContext.Provider value={{
      quiz, startQuiz, answerQuestion, nextQuestion, prevQuestion,
      flagQuestion, finishQuiz, resetQuiz
    }}>
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const context = useContext(QuizContext);
  if (!context) throw new Error('useQuiz must be used within QuizProvider');
  return context;
}
