import { Header } from './components/layout/Header';
import { JournalPage } from './components/journal/JournalPage';

export function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <JournalPage />
    </div>
  );
}
