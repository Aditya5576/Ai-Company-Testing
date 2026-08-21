import { useState } from 'react';
import { Header } from './components/Header';

export default function App() {
  const [welcomeMessage, setWelcomeMessage] = useState<string | null>(null);

  const handleGetStarted = () => {
    setWelcomeMessage('Welcome! Test project active.');
  };

  return (
    <>
      <Header />
      <main className="main-content">
        <div className="card">
          <h2 className="card-heading">Welcome to the AI Company Test App.</h2>
          <p className="subtitle">
            This clean test application is designed for evaluating requirement execution workflows.
          </p>

          <button onClick={handleGetStarted} className="btn-primary">
            Get Started
          </button>

          {welcomeMessage && (
            <div className="message-box">
              {welcomeMessage}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
