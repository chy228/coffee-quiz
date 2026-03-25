import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { fetchQuestions, submitAnswers } from '../api/quizApi';
import { QUESTION_COUNT } from '../config';
import DecoButton from '../components/DecoButton';
import QuestionCard from '../components/QuestionCard';
import { bossUrlForSeed, bossSeedForQuestion } from '../bossAvatars';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function QuizPage() {
  const {
    playerId,
    questions,
    answers,
    setQuestions,
    setAnswer,
    setResult,
    resetQuiz,
  } = useGame();
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const hasFetched = useRef(false);

  useEffect(() => {
    if (!playerId) {
      navigate('/', { replace: true });
      return;
    }
    if (questions.length > 0) {
      setLoading(false);
      return;
    }
    if (hasFetched.current) return;
    hasFetched.current = true;
    setLoadError(null);
    fetchQuestions(QUESTION_COUNT)
      .then((res) => {
        setQuestions(res.questions);
        setLoading(false);
      })
      .catch(() => {
        setLoadError('Couldn’t load questions.');
        setLoading(false);
      });
  }, [playerId, questions.length, setQuestions, navigate]);

  const currentQuestion = questions[currentIndex];
  const answerForCurrent = answers.find((a) => a.questionNumber === currentQuestion?.questionNumber)?.choice;
  const allAnswered = questions.length > 0 && questions.every((q) => answers.some((a) => a.questionNumber === q.questionNumber));

  async function handleSubmit() {
    if (!allAnswered || submitting) return;
    setSubmitError(null);
    setSubmitting(true);
    try {
      const result = await submitAnswers({
        id: playerId,
        answers,
        questionCount: questions.length,
      });
      setResult(result);
      navigate('/result');
    } catch {
      setSubmitError('Failed to submit. Try again.');
      setSubmitting(false);
    }
  }

  if (!playerId) {
    return null;
  }

  if (loading) {
    return (
      <div className="quiz-page quiz-page--loading">
        <p className="quiz-page__loading-text">Loading questions…</p>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="quiz-page">
        <p className="quiz-page__error">{loadError}</p>
        <DecoButton
          onClick={() => {
            setLoading(true);
            setLoadError(null);
            hasFetched.current = true;
            fetchQuestions(QUESTION_COUNT)
              .then((res) => {
                setQuestions(res.questions);
                setLoading(false);
              })
              .catch(() => {
                setLoadError('Couldn’t load questions.');
                setLoading(false);
              });
          }}
        >
          Retry
        </DecoButton>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="quiz-page">
        <p className="quiz-page__error">No questions available.</p>
      </div>
    );
  }

  const bossSeed = bossSeedForQuestion(currentQuestion.questionNumber);

  return (
    <div className="quiz-page">
      <div className="quiz-page__progress-wrap">
        <div
          className="quiz-page__progress-bar"
          style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
        />
        <span className="quiz-page__progress-text">
          Question {currentIndex + 1} of {questions.length}
        </span>
      </div>

      <QuestionCard>
        <div className="quiz-page__media">
          <img
            src={bossUrlForSeed(bossSeed)}
            alt=""
            className="quiz-page__boss"
            width={72}
            height={72}
          />
        </div>
        <h3 className="quiz-page__question-text">{currentQuestion.text}</h3>
        <div className="quiz-page__options">
          {OPTION_LETTERS.map((letter) => {
            const optionText = currentQuestion.options[letter];
            const isSelected = answerForCurrent === letter;
            return (
              <button
                key={letter}
                type="button"
                className={`quiz-page__option ${isSelected ? 'quiz-page__option--selected' : ''}`}
                onClick={() => setAnswer(currentQuestion.questionNumber, letter)}
              >
                <span className="quiz-page__option-letter">{letter}</span>
                <span className="quiz-page__option-text">{optionText}</span>
              </button>
            );
          })}
        </div>
      </QuestionCard>

      <div className="quiz-page__nav">
        <DecoButton
          variant="secondary"
          onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
          disabled={currentIndex === 0}
        >
          Previous
        </DecoButton>

        {currentIndex < questions.length - 1 ? (
          <DecoButton
            variant="primary"
            onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
          >
            Next
          </DecoButton>
        ) : (
          <DecoButton
            variant="primary"
            onClick={handleSubmit}
            disabled={!allAnswered || submitting}
          >
            {submitting ? 'Submitting…' : 'Submit'}
          </DecoButton>
        )}

        <button
          type="button"
          className="quiz-page__start-over"
          onClick={() => {
            resetQuiz();
            navigate('/');
          }}
        >
          Start over
        </button>
      </div>

      {submitError && (
        <div className="quiz-page__submit-error">
          <p className="quiz-page__error">{submitError}</p>
          <DecoButton onClick={handleSubmit} disabled={!allAnswered || submitting}>
            Retry submit
          </DecoButton>
        </div>
      )}
    </div>
  );
}
