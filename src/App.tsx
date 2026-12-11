/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  STORAGE_PARTICIPANT_KEY,
  loadQuestionPacks,
  saveQuestionPacks,
} from './data/defaultQuestions';
import { ExamResult, QuestionPack } from './types/cbt';
import { LandingPage } from './components/LandingPage';
import { ExamPage } from './components/ExamPage';
import { ResultPage } from './components/ResultPage';
import { JsonManagerModal } from './components/JsonManagerModal';

type AppView = 'landing' | 'exam' | 'result';

export default function App() {
  const [packs, setPacks] = useState<QuestionPack[]>(() => loadQuestionPacks());
  const [selectedPackId, setSelectedPackId] = useState<string>(
    () => loadQuestionPacks()[0]?.id || ''
  );
  const [participantName, setParticipantName] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_PARTICIPANT_KEY) || '';
    } catch {
      return '';
    }
  });
  const [durationMinutes, setDurationMinutes] = useState<number>(10);
  const [view, setView] = useState<AppView>('landing');
  const [examSessionKey, setExamSessionKey] = useState<number>(1);
  const [examResult, setExamResult] = useState<ExamResult | null>(null);
  const [isJsonModalOpen, setIsJsonModalOpen] = useState<boolean>(false);

  const activePack = packs.find((p) => p.id === selectedPackId) || packs[0];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PARTICIPANT_KEY, participantName);
    } catch {
      // Ignore storage error
    }
  }, [participantName]);

  const handleSavePacks = (updatedPacks: QuestionPack[], nextSelectedId?: string) => {
    setPacks(updatedPacks);
    saveQuestionPacks(updatedPacks);
    if (nextSelectedId && updatedPacks.some((p) => p.id === nextSelectedId)) {
      setSelectedPackId(nextSelectedId);
    } else if (!updatedPacks.some((p) => p.id === selectedPackId)) {
      setSelectedPackId(updatedPacks[0]?.id || '');
    }
  };

  const handleStartExam = () => {
    if (!activePack) return;
    setExamResult(null);
    setExamSessionKey((k) => k + 1);
    setView('exam');
    window.scrollTo({ top: 0 });
  };

  const handleFinishExam = (result: ExamResult) => {
    setExamResult(result);
    setView('result');
    window.scrollTo({ top: 0 });
  };

  const handleRetryExam = () => {
    setExamResult(null);
    setExamSessionKey((k) => k + 1);
    setView('exam');
    window.scrollTo({ top: 0 });
  };

  const handleBackHome = () => {
    setView('landing');
    window.scrollTo({ top: 0 });
  };

  return (
    <>
      {view === 'landing' && (
        <LandingPage
          packs={packs}
          selectedPackId={activePack?.id || ''}
          onSelectPackId={(id) => {
            setSelectedPackId(id);
            const found = packs.find((p) => p.id === id);
            if (found && [10, 30, 60, 120].includes(found.defaultDurationMinutes)) {
              setDurationMinutes(found.defaultDurationMinutes);
            }
          }}
          participantName={participantName}
          onChangeParticipantName={setParticipantName}
          durationMinutes={durationMinutes}
          onChangeDurationMinutes={setDurationMinutes}
          onStartExam={handleStartExam}
          onOpenJsonManager={() => setIsJsonModalOpen(true)}
        />
      )}

      {view === 'exam' && activePack && (
        <ExamPage
          key={examSessionKey}
          participantName={participantName.trim() || 'Peserta UKMPPD'}
          pack={activePack}
          durationMinutes={durationMinutes}
          onFinishExam={handleFinishExam}
        />
      )}

      {view === 'result' && examResult && (
        <ResultPage
          result={examResult}
          onRetry={handleRetryExam}
          onBackHome={handleBackHome}
        />
      )}

      {isJsonModalOpen && (
        <JsonManagerModal
          packs={packs}
          selectedPackId={activePack?.id || ''}
          onSavePacks={handleSavePacks}
          onClose={() => setIsJsonModalOpen(false)}
        />
      )}
    </>
  );
}
