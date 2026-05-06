import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Gender = 'male' | 'female' | null;
export type Goal = 'fatLoss' | 'muscle' | 'shape' | null;
export type Activity = 'low' | 'medium' | 'high' | null;
export type Unit = 'metric' | 'imperial';

interface QuizState {
  gender: Gender;
  goal: Goal;
  age: number | null;
  height: number | null;
  weight: number | null;
  targetWeight: number | null;
  activity: Activity;
  unit: Unit;
  currentStep: 1 | 2 | 3 | 4 | 5;
  setGender: (gender: Gender) => void;
  setGoal: (goal: Goal) => void;
  setAge: (age: number | null) => void;
  setHeight: (height: number | null) => void;
  setWeight: (weight: number | null) => void;
  setTargetWeight: (targetWeight: number | null) => void;
  setActivity: (activity: Activity) => void;
  setUnit: (unit: Unit) => void;
  setCurrentStep: (step: 1 | 2 | 3 | 4 | 5) => void;
  resetStore: () => void;
}

const initialState = {
  gender: null,
  goal: null,
  age: null,
  height: null,
  weight: null,
  targetWeight: null,
  activity: null,
  unit: 'metric' as Unit,
  currentStep: 1 as const,
};

export const useQuizStore = create<QuizState>()(
  persist(
    (set) => ({
      ...initialState,
      setGender: (gender) => set({ gender }),
      setGoal: (goal) => set({ goal }),
      setAge: (age) => set({ age }),
      setHeight: (height) => set({ height }),
      setWeight: (weight) => set({ weight }),
      setTargetWeight: (targetWeight) => set({ targetWeight }),
      setActivity: (activity) => set({ activity }),
      setUnit: (unit) => set({ unit }),
      setCurrentStep: (step) => set({ currentStep: step }),
      resetStore: () => set(initialState),
    }),
    {
      name: 'quiz-storage',
    }
  )
);
