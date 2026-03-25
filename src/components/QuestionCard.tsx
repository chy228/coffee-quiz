import type { ReactNode } from 'react';

interface QuestionCardProps {
  children: ReactNode;
  className?: string;
}

export default function QuestionCard({ children, className = '' }: QuestionCardProps) {
  return (
    <div className={`question-card ${className}`.trim()}>
      <div className="question-card__frame">{children}</div>
    </div>
  );
}
