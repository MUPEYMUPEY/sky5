import { Link } from "@tanstack/react-router";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { getSigningDocument, submitSignature, exportSignedDocument } from "@/skysygn/lib/documents.functions";
import { SignaturePad } from "@/skysygn/components/signature-pad";
import { downloadPdf } from "@/skysygn/lib/download";
import { fieldLabels } from "@/skysygn/components/workspace";
import { PdfPage } from "@/skysygn/components/pdf-page";
import { Button } from "@/components/ui/button";

import { downloadClientDocument } from "@/skysygn/lib/clients.functions";

export function SignDocument({ token, recipientId }: { token?: string; recipientId?: string }) {
  const access = token ? { token } : { recipientId };
  const load = useServerFn(getSigningDocument);
  const submit = useServerFn(submitSignature);
  const exportPdf = useServerFn(exportSignedDocument);
  const q = useQuery({ queryKey: ['skysygn-sign', token ?? recipientId], queryFn: () => load({ data: access }), retry: false });
  const [name, setName] = useState("");
  const [consent, setConsent] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});
  const [geo, setGeo] = useState<{ lat: number; lng: number; accuracy: number; capturedAt: string } | null>(null);
  const [geoState, setGeoState] = useState<"idle" | "loading" | "denied">("idle");
  const askGeo = () => {
    if (!navigator.geolocation) { setGeoState("denied"); return; }
    setGeoState("loading");
    navigator.geolocation.getCurrentPosition(
      (p) => { setGeo({ lat: p.coords.latitude, lng: p.coords.longitude, accuracy: Math.round(p.coords.accuracy), capturedAt: new Date(p.timestamp).toISOString() }); setGeoState("idle"); },
      () => setGeoState("denied"),
      { enableHighAccuracy: true, timeout: 15000 },
    );
  };
  const m = useMutation({ mutationFn: () => submit({ data: { ...access, name, consent: true, values, ...(geo ? { geo } : {}) } }) });
  const clientExport = useServerFn(downloadClientDocument);
  const dl = useMutation({ mutationFn: () => recipientId ? clientExport({ data: { recipientId } }) : exportPdf({ data: { token } }), onSuccess: (r) => downloadPdf(r.base64, r.title) });
  if (q.isPending) return <p className="p-10 text-center">Chargement…</p>;
  if (q.error) return <p className="p-10 text-center text-destructive">{q.error.message}</p>;
  const d = q.data;
  const done = d.signedAt || m.data?.signedAt;
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="mb-1 text-2xl font-semibold">{d.title}</h1>
      <p className="mb-6 text-muted-foreground">Destinataire : {d.name} · Appareil : {typeof navigator === "undefined" ? "—" : navigator.userAgent.split(") ")[0]?.split("(")[1] ?? "navigateur"}</p>
      <div className="mb-6 grid gap-4">
        {Array.from({ length: d.pages }, (_, i) => <PdfPage key={i} url={d.url} page={i + 1} />)}
      </div>
      {done ? (
        <div className="notice grid gap-3">
          <p>Document signé le {new Date(String(done)).toLocaleString("fr-FR")}.</p>
          {m.data?.emailWarning && <p role="alert">{m.data.emailWarning}</p>}
          <p className="text-sm text-muted-foreground">Horodatage, appareil et empreinte du document sont consignés dans le journal de signature joint au PDF.</p>
          {(d.status === "signed" || dl.data) ? null : <p className="text-sm text-muted-foreground">Le PDF final sera disponible quand tous les destinataires auront signé.</p>}
          {dl.error && <p className="text-destructive">{dl.error.message}</p>}
          <Button type="button" onClick={() => dl.mutate()} disabled={dl.isPending}>{dl.isPending ? "Préparation…" : "Télécharger le PDF signé"}</Button>
        </div>
      ) : (
        <form className="settings-form grid gap-3" onSubmit={(e) => { e.preventDefault(); m.mutate(); }}>
          <label>Nom complet<input className="signing-input" value={name} onChange={(e) => setName(e.target.value)} required minLength={2} /></label>
          {d.fields.filter((f) => f.kind !== "date").map((f) => (
            <div key={f.id} className="grid gap-1"><span>{fieldLabels[f.kind]} (page {f.page})</span>
              {f.kind === "signature" || f.kind === "initials"
                ? <SignaturePad label={`${fieldLabels[f.kind]} page ${f.page}`} onChange={(v) => setValues((prev) => ({ ...prev, [f.id]: v }))} />
                : f.kind === "checkbox"
                ? <input type="checkbox" checked={values[f.id] === "Oui"} onChange={(e) => setValues({ ...values, [f.id]: e.target.checked ? "Oui" : "" })} />
                : <input className="signing-input" value={values[f.id] ?? ""} onChange={(e) => setValues({ ...values, [f.id]: e.target.value })} required />}
            </div>
          ))}
          <div className="grid gap-1 rounded-md border p-3 text-sm">
            <span>Optionnel : certifier ma position géographique pour renforcer la preuve de signature.</span>
            {geo ? <span className="text-primary">📍 Position enregistrée (précision ~{geo.accuracy} m)</span>
              : <Button type="button" variant="outline" onClick={askGeo} disabled={geoState === "loading"}>{geoState === "loading" ? "Localisation…" : "Partager ma position"}</Button>}
            {geoState === "denied" && !geo && <span className="text-muted-foreground">Position non disponible : vous pouvez tout de même signer.</span>}
          </div>
          <label className="flex items-center gap-2"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />J’accepte de signer ce document électroniquement.</label>
          {m.error && <p className="text-destructive">{m.error.message}</p>}
          <Button type="submit" disabled={m.isPending || !consent || d.fields.some((f) => (f.kind === "signature" || f.kind === "initials") && !values[f.id])}>Signer</Button>
        </form>
      )}
    </main>
  );
}
