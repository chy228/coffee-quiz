import type { ReactNode } from 'react';

interface AppShellProps {
  children: ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  return (
    <div className="app-shell">
      <header className="app-shell__header">
        <div className="app-shell__header-line" />
        <h1 className="app-shell__title">Coffee Challenge Quiz</h1>
        <div className="app-shell__header-line" />
      </header>
      <main className="app-shell__main">
        <div className="app-shell__panel">{children}</div>
      </main>
    </div>
  );
}
