export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D', 'E'];

export interface Question {
  id: string;
  skdi: string;
  sistemOrgan: string;
  divisi: string;
  vignette: string;
  pertanyaan: string;
  imageUrl?: string;
  imageCaption?: string;
  pilihan: Record<OptionKey, string>;
  kunci: OptionKey;
  pembahasan: string;
}

export interface QuestionPack {
  id: string;
  nama: string;
  deskripsi: string;
  divisiUtama: string;
  defaultDurationMinutes: number;
  createdAt: string;
  isDefault?: boolean;
  soal: Question[];
}

export interface ExamResult {
  participantName: string;
  pack: QuestionPack;
  answers: Record<string, OptionKey>;
  doubtful: Record<string, boolean>;
  timeUsedSeconds: number;
  totalDurationSeconds: number;
  finishedReason: 'manual' | 'timeout';
  completedAt: string;
}
