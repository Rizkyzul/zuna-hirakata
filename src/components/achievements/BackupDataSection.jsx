import { useRef } from 'react';
import { Download, Upload, Trash2 } from 'lucide-react';

export function BackupDataSection({ message, setMessage, onExportJson, onImportJson, onOpenReset }) {
  const fileInputRef = useRef(null);

  const handleDownload = () => {
    try {
      const json = onExportJson();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `zuna-hirakata-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setMessage({ tone: 'success', text: 'Progres berhasil diekspor sebagai file JSON.' });
    } catch {
      setMessage({ tone: 'error', text: 'Gagal mengekspor data progres.' });
    }
  };

  const handleImportFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      onImportJson(await file.text());
      setMessage({ tone: 'success', text: 'Progres berhasil diimpor dan dipulihkan.' });
    } catch {
      setMessage({ tone: 'error', text: 'File JSON tidak valid atau rusak.' });
    } finally {
      e.target.value = '';
    }
  };

  return (
    <section className="rounded-2xl bg-white dark:bg-paper-darkCard border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 shadow-soft dark:shadow-soft-dark">
      <h2 className="text-base font-bold text-slate-900 dark:text-slate-50 mb-1">Kelola Data Lokal</h2>
      <p className="text-xs text-slate-500 dark:text-slate-400 mb-3.5">Cadangkan atau pindahkan progres kapan saja lewat JSON.</p>
      {message && (
        <div role="status" className={`mb-3 px-3 py-2 rounded-xl text-xs font-semibold border ${message.tone === 'success' ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200' : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'}`}>
          {message.text}
        </div>
      )}
      <div className="flex flex-col sm:flex-row gap-2.5">
        <button type="button" onClick={handleDownload} className="flex-1 min-h-[46px] px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-paper-darkElev text-sm font-bold inline-flex items-center justify-center gap-2"><Download className="w-4 h-4" /> Ekspor JSON</button>
        <input ref={fileInputRef} type="file" accept="application/json,.json" onChange={handleImportFile} className="sr-only" aria-label="Pilih file backup JSON" />
        <button type="button" onClick={() => fileInputRef.current?.click()} className="flex-1 min-h-[46px] px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-paper-darkElev text-sm font-bold inline-flex items-center justify-center gap-2"><Upload className="w-4 h-4" /> Impor JSON</button>
        <button type="button" onClick={onOpenReset} className="min-h-[46px] px-4 rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50/70 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 text-sm font-bold inline-flex items-center justify-center gap-2"><Trash2 className="w-4 h-4" /> Reset Data</button>
      </div>
    </section>
  );
}
