import { QuizActivity } from '../types';

/** Saves the quiz history for one exam as a JSON file. Web/PWA only. */
export const downloadHistory = (exam: string, history: QuizActivity[]) => {
  // "AWS Certified ... (SAA-C03)" -> "saa-c03"
  const code = (exam.match(/\(([^)]+)\)\s*$/)?.[1] ?? exam)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');
  const date = new Date().toISOString().slice(0, 10);

  const blob = new Blob([JSON.stringify(history, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `cert-trainer-${code}-history-${date}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  // Give the browser time to start the download before releasing the file
  setTimeout(() => URL.revokeObjectURL(url), 10000);
};
