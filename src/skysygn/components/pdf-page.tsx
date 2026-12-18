import { useEffect, useRef, useState } from 'react';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

export function PdfPage({ url, page, onLoaded }: { url: string; page: number; onLoaded?: (pages: number) => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [error,setError] = useState('');
  useEffect(() => {
    let stopped = false;
    let destroy: (() => void) | undefined;
    setError('');
    void (async () => {
      const pdfjs = await import('pdfjs-dist');
      if (stopped) return;
      pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
      const task = pdfjs.getDocument({ url });
      destroy = () => { void task.destroy(); };
      const doc = await task.promise;
      if (stopped) return;
      onLoaded?.(doc.numPages);
      const pdfPage = await doc.getPage(page);
      const canvas = ref.current;
      if (!canvas || stopped) return;
      const viewport = pdfPage.getViewport({ scale:1.6 });
      canvas.width = viewport.width; canvas.height = viewport.height;
      await pdfPage.render({ canvas, viewport }).promise;
    })().catch(() => { if (!stopped) setError('Impossible d’afficher le PDF. Rouvrez le document.'); });
    return () => { stopped = true; destroy?.(); };
  },[url,page,onLoaded]);
  return <>{error ? <p className="error-text">{error}</p> : <canvas ref={ref} aria-label={`Page ${page} du document`} />}</>;
}