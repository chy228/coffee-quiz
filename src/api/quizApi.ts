const BASE_URL = import.meta.env.VITE_GOOGLE_APP_SCRIPT_URL;

export interface QuestionOption {
  A: string;
  B: string;
  C: string;
  D: string;
}

export interface Question {
  questionNumber: number;
  text: string;
  options: QuestionOption;
}

export interface FetchQuestionsResponse {
  questions: Question[];
}

export async function fetchQuestions(count: number): Promise<FetchQuestionsResponse> {
  const url = `${BASE_URL}?mode=questions&count=${count}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch questions');
  return res.json();
}

export interface SubmitAnswersPayload {
  id: string;
  answers: { questionNumber: number; choice: string }[];
  questionCount: number;
}

export interface SubmitResult {
  score: number;
  isPass: boolean;
  passThreshold: number;
  attempts: number;
  totalScore: number;
  highestScore: number;
  firstClearScore: number | '';
  clearCount: number;
  incorrectQuestions: number[];
  latestPlayTime: string;
}

export async function submitAnswers(payload: SubmitAnswersPayload): Promise<SubmitResult> {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ mode: 'submit', ...payload }),
  });
  if (!res.ok) throw new Error('Failed to submit answers');
  return res.json();
}
