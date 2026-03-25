import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import DecoButton from '../components/DecoButton';

export default function ResultPage() {
  const { result, resetQuiz, questions, answers } = useGame();
  const navigate = useNavigate();

  useEffect(() => {
    if (!result) {
      navigate('/', { replace: true });
      return;
    }
    window.scrollTo(0, 0);
  }, [result, navigate]);

  function handlePlayAgain() {
    resetQuiz();
    navigate('/quiz');
  }

  if (!result) return null;

  const dateStr = result.latestPlayTime
    ? new Date(result.latestPlayTime).toLocaleString()
    : '—';

  return (
    <div className="result-page">
      <h2 className="result-page__title">
        {result.isPass ? 'You passed! 😆' : 'Not quite 😔'}
      </h2>
      <div className={`result-page__score ${result.isPass ? 'result-page__score--pass' : ''}`}>
        <span className="result-page__score-value">{result.score}</span>
        <span className="result-page__score-divider">/</span>
        <span className="result-page__score-threshold">{questions.length}</span>
      </div>
      <dl className="result-page__stats">
        <dt>Attempts</dt>
        <dd>{result.attempts}</dd>
        <dt>Highest score</dt>
        <dd>{result.highestScore}</dd>
        <dt>First clear score</dt>
        <dd>{result.firstClearScore !== '' ? result.firstClearScore : '—'}</dd>
        <dt>Clears</dt>
        <dd>{result.clearCount}</dd>
        <dt>Latest play</dt>
        <dd>{dateStr}</dd>
      </dl>
      <div className="result-page__actions">
        <DecoButton variant="primary" onClick={handlePlayAgain}>
          Play again
        </DecoButton>
        <DecoButton
          variant="ghost"
          onClick={() => {
            resetQuiz();
            navigate('/');
          }}
        >
          Homepage
        </DecoButton>
      </div>

      {result.incorrectQuestions && result.incorrectQuestions.length > 0 && (
        <div className="result-page__incorrect-section">
          <h3 className="result-page__incorrect-title">Incorrect Questions</h3>
          <ul className="result-page__incorrect-list">
            {result.incorrectQuestions.map((qNum) => {
              const qIdx = questions.findIndex((q) => q.questionNumber === qNum);
              const q = questions[qIdx];
              const userChoiceLetter = answers.find((a) => a.questionNumber === qNum)?.choice;
              const userChoiceText = q?.options[userChoiceLetter as keyof typeof q.options];

              return (
                <li key={qNum} className="result-page__incorrect-item">
                  <div className="result-page__incorrect-q-header">
                    <span className="result-page__incorrect-qnum">#{qIdx + 1}:</span> {q?.text || 'Unknown question'}
                  </div>
                  <div className="result-page__incorrect-choice">
                    Your choice: <span className="result-page__incorrect-choice-val">{userChoiceLetter}) {userChoiceText}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
