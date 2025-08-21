import { ThemeProvider } from './providers/ThemeProvider';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { PreludeCanvas } from './sections/PreludeCanvas';
import { LearnerCartography } from './sections/LearnerCartography';
import { TacticStack } from './sections/TacticStack';
import { RhythmLedger } from './sections/RhythmLedger';
import { UnitBoardwalk } from './sections/UnitBoardwalk';
import { EvidenceStudio } from './sections/EvidenceStudio';
import { EchoesWall } from './sections/EchoesWall';
import { OpenInvite } from './sections/OpenInvite';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white font-sans">
        <Header />
        
        <main>
          <PreludeCanvas />
          <LearnerCartography />
          <TacticStack />
          <RhythmLedger />
          <UnitBoardwalk />
          <EvidenceStudio />
          <EchoesWall />
          <OpenInvite />
        </main>
        
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;