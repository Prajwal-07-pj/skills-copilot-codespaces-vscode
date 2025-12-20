import { useState, useCallback } from 'react';
import { GlobalWorkerOptions, getDocument } from 'pdfjs-dist/build/pdf';
import mammoth from 'mammoth';
import { useDropzone } from 'react-dropzone';
import { FileUp, File, X, CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface UploadPanelProps {
  onUploadComplete: (fileName: string, contentText?: string) => void;
  disabled?: boolean;
}

const UploadPanel = ({ onUploadComplete, disabled }: UploadPanelProps) => {
  const [file, setFile] = useState<File | null>(null);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'complete'>('idle');
  const [extractedText, setExtractedText] = useState<string>('');
  const [manualText, setManualText] = useState<string>('');

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      const f = acceptedFiles[0];
      setFile(f);
      setUploadStatus('uploading');

      const finish = (text?: string) => {
        setUploadStatus('complete');
        if (text) setExtractedText(text);
        onUploadComplete(f.name, text);
      };

      // Try to read text content
      if (f.type === 'text/plain') {
        const reader = new FileReader();
        reader.onload = (e) => finish((e.target?.result as string) || '');
        reader.onerror = () => finish('');
        reader.readAsText(f);
      } else if (f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf')) {
        // Extract text from PDF using pdfjs-dist
        (async () => {
          try {
            const ab = await f.arrayBuffer();
            // Use CDN worker as a simple setup; can be replaced with local worker file if needed
            GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
            const pdf = await getDocument({ data: ab }).promise;
            let fullText = '';
            for (let i = 1; i <= pdf.numPages; i++) {
              const page = await pdf.getPage(i);
              const content = await page.getTextContent();
              const pageText = content.items.map((item: any) => ('str' in item ? item.str : '')).join(' ');
              fullText += '\n' + pageText;
            }
            finish(fullText.trim());
          } catch (err) {
            console.error('PDF extraction failed', err);
            finish('');
          }
        })();
      } else if (f.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || f.name.toLowerCase().endsWith('.docx')) {
        // Extract text from DOCX using mammoth (HTML -> text)
        (async () => {
          try {
            const ab = await f.arrayBuffer();
            const result = await mammoth.convertToHtml({ arrayBuffer: ab });
            const html = result.value || '';
            const text = html
              .replace(/<\s*br\s*\/?>/gi, '\n')
              .replace(/<[^>]+>/g, ' ')
              .replace(/\s+/g, ' ')
              .trim();
            finish(text);
          } catch (err) {
            console.error('DOCX extraction failed', err);
            finish('');
          }
        })();
      } else {
        // Other formats: no extraction; user can paste in Manual Syllabus
        setTimeout(() => finish(''), 800);
      }
    }
  }, [onUploadComplete]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'text/plain': ['.txt'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    maxFiles: 1,
    disabled: disabled || uploadStatus === 'uploading',
  });

  const removeFile = () => {
    setFile(null);
    setUploadStatus('idle');
  };

  if (disabled) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-border/50 bg-muted/30 p-8">
        <div className="flex flex-col items-center justify-center gap-4 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
            <FileUp className="h-8 w-8 text-muted-foreground" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-muted-foreground">Upload Disabled</h3>
            <p className="text-sm text-muted-foreground">
              Guest accounts cannot upload files. Please login to access this feature.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div
        {...getRootProps()}
        className={cn(
          'cursor-pointer rounded-2xl border-2 border-dashed p-8 transition-all duration-300',
          isDragActive
            ? 'border-primary bg-primary/5'
            : 'border-border/50 bg-card hover:border-primary/50 hover:bg-primary/5',
          uploadStatus === 'uploading' && 'pointer-events-none opacity-50'
        )}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center justify-center gap-4 text-center">
          <div className={cn(
            'flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-300',
            isDragActive ? 'gradient-bg scale-110' : 'bg-primary/10'
          )}>
            <FileUp className={cn(
              'h-8 w-8 transition-colors',
              isDragActive ? 'text-primary-foreground' : 'text-primary'
            )} />
          </div>
          <div>
            <h3 className="text-lg font-semibold">
              {isDragActive ? 'Drop your file here' : 'Upload your notes'}
            </h3>
            <p className="text-sm text-muted-foreground">
              Drag & drop or click to browse. Supports PDF, DOC, DOCX, TXT
            </p>
          </div>
        </div>
      </div>

      {file && (
        <div className="glass-card rounded-xl p-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <File className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">{file.name}</p>
                <p className="text-xs text-muted-foreground">
                  {(file.size / 1024).toFixed(1)} KB
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {uploadStatus === 'uploading' && (
                <Loader2 className="h-5 w-5 animate-spin text-primary" />
              )}
              {uploadStatus === 'complete' && (
                <CheckCircle2 className="h-5 w-5 text-success" />
              )}
              <Button
                variant="ghost"
                size="icon"
                onClick={removeFile}
                className="h-8 w-8"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
          {uploadStatus === 'complete' && (
            <div className="mt-3">
              <p className="text-xs text-muted-foreground">Extracted text preview (if available):</p>
              <div className="mt-2 max-h-36 overflow-auto rounded-md border bg-muted/30 p-2 text-xs">
                {extractedText ? extractedText.slice(0, 800) : 'No text extracted. For PDFs/DOCX, use Manual Syllabus below.'}
              </div>
            </div>
          )}
        </div>
      )}

      <div className="glass-card rounded-xl p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold">Manual Syllabus (optional)</p>
          <Button
            size="sm"
            variant="outline"
            onClick={() => onUploadComplete('Manual Input', manualText)}
            disabled={!manualText.trim()}
          >
            Use This Content
          </Button>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Paste syllabus or notes if file text couldn’t be extracted.
        </p>
        <textarea
          className="mt-3 w-full resize-y rounded-md border bg-background p-2 text-sm outline-none"
          rows={6}
          value={manualText}
          onChange={(e) => setManualText(e.target.value)}
          placeholder="Paste syllabus headings, units, topics, and objectives..."
        />
      </div>
    </div>
  );
};

export default UploadPanel;
