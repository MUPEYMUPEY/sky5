export function downloadPdf(base64: string, title: string) {
  const bytes = Uint8Array.from(atob(base64),c => c.charCodeAt(0));
  const url = URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
  const link = document.createElement('a'); link.href = url; link.download = title; link.click();
  setTimeout(() => URL.revokeObjectURL(url),1000);
}