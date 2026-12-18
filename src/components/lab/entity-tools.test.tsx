import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";

const state = vi.hoisted(() => ({ navigate: vi.fn(), search: vi.fn(), links: vi.fn(), link: vi.fn(), unlink: vi.fn(), tags: vi.fn(), create: vi.fn(), attach: vi.fn(), dispatch: vi.fn(), pipelines: vi.fn() }));
vi.mock("@tanstack/react-start", () => ({ useServerFn: (fn: unknown) => fn }));
vi.mock("@tanstack/react-router", () => ({ useRouter: () => ({ navigate: state.navigate }) }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { auth: { getSession: async () => ({ data: { session: { user: { id: "owner" } } } }), onAuthStateChange: () => ({ data: { subscription: { unsubscribe: vi.fn() } } }) } } }));
vi.mock("@/lib/lab.functions", () => ({ searchLabGlobal: state.search, getLinkedEntities: state.links, linkEntities: state.link, unlinkEntities: state.unlink, listLabTags: state.tags, createLabTag: state.create, setLabTag: state.attach, dispatchLabEntity: state.dispatch, getDispatchPipelines: state.pipelines }));
import { Omnibar } from "./Omnibar";
import { LinkedEntitiesWidget } from "./LinkedEntitiesWidget";
import { TagBadgePicker } from "./TagBadgePicker";
import { SendToMenu } from "./SendToMenu";

const source = { app: "skysygn", id: "11111111-1111-4111-8111-111111111111" };
const target = { app: "bizcontacts", type: "biz_contacts", id: "22222222-2222-4222-8222-222222222222", title: "Alice Martin", subtitle: "alice@example.test", url: "/bizcontacts/contacts/22222222-2222-4222-8222-222222222222" };
function mount(children: ReactNode) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });
  return render(<QueryClientProvider client={client}>{children}</QueryClientProvider>);
}
beforeEach(() => {
  vi.clearAllMocks();
  vi.stubGlobal("ResizeObserver", class { observe() {} unobserve() {} disconnect() {} });
  HTMLElement.prototype.scrollIntoView = vi.fn();
  HTMLElement.prototype.hasPointerCapture = () => false;
  state.search.mockResolvedValue({ items: [target], unavailable: [] });
  state.links.mockResolvedValue([]);
  state.link.mockResolvedValue({ id: "link-id" });
  state.unlink.mockResolvedValue({ ok: true });
  state.tags.mockResolvedValue({ tags: [{ id: "tag-id", name: "Prioritaire", color: "#16a34a" }], selected: ["tag-id"] });
  state.create.mockResolvedValue({ id: "created-tag", name: "Projet", color: "#16a34a" });
  state.attach.mockResolvedValue({ ok: true });
  state.dispatch.mockResolvedValue({ entity: { ...target, app: "skycloud" } });
  state.pipelines.mockResolvedValue([{ id: "pipeline-id", name: "Assistance" }]);
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe("Outils transversaux sans service externe", () => {
  it("ouvre et ferme la recherche globale avec Ctrl+K", () => {
    mount(<Omnibar />);
    fireEvent.keyDown(document, { key: "k", ctrlKey: true });
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    fireEvent.keyDown(document, { key: "k", ctrlKey: true });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
  it("recherche après debounce puis navigue avec Entrée depuis Cmd+K", async () => {
    mount(<Omnibar />);
    fireEvent.keyDown(document, { key: "k", metaKey: true });
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "Alice" } });
    expect(state.search).not.toHaveBeenCalled();
    await waitFor(() => expect(state.search).toHaveBeenCalledWith({ data: { query: "Alice" } }));
    await screen.findByRole("option");
    fireEvent.keyDown(screen.getByRole("combobox"), { key: "ArrowDown" });
    fireEvent.keyDown(screen.getByRole("combobox"), { key: "Enter" });
    await waitFor(() => expect(state.navigate).toHaveBeenCalledWith({ href: target.url }));
  });
  it("lie une entité choisie au document courant", async () => {
    mount(<LinkedEntitiesWidget ref={source} />);
    await waitFor(() => expect(screen.getByRole("button", { name: "Lier une entité" })).toBeEnabled());
    fireEvent.click(screen.getByRole("button", { name: "Lier une entité" }));
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "Alice" } });
    fireEvent.click(await screen.findByRole("option"));
    await waitFor(() => expect(state.link).toHaveBeenCalledWith({ data: { sourceApp: "skysygn", sourceId: source.id, targetApp: "bizcontacts", targetId: target.id, relationType: "related" } }));
  });
  it("supprime le lien choisi et non une entité métier", async () => {
    state.links.mockResolvedValue([{ linkId: "link-id", relationType: "related", entity: target }]);
    mount(<LinkedEntitiesWidget ref={source} />);
    fireEvent.click(await screen.findByRole("button", { name: "Supprimer le lien Alice Martin" }));
    await waitFor(() => expect(state.unlink).toHaveBeenCalledWith({ data: { id: "link-id" } }));
  });
  it("détache un tag uniquement de l'entité courante", async () => {
    mount(<TagBadgePicker ref={source} />);
    fireEvent.click(await screen.findByRole("button", { name: "Détacher Prioritaire" }));
    await waitFor(() => expect(state.attach).toHaveBeenCalledWith({ data: { ref: source, tagId: "tag-id", attached: false } }));
  });
  it("crée un tag coloré et l'associe en une action", async () => {
    mount(<TagBadgePicker ref={source} />);
    await waitFor(() => expect(screen.getByRole("button", { name: "Tags" })).toBeEnabled());
    fireEvent.click(screen.getByRole("button", { name: "Tags" }));
    fireEvent.change(screen.getByRole("textbox", { name: "Nom du nouveau tag" }), { target: { value: "Projet" } });
    fireEvent.change(screen.getByLabelText("Couleur du nouveau tag"), { target: { value: "#ef4444" } });
    fireEvent.click(screen.getByRole("button", { name: "Créer" }));
    await waitFor(() => expect(state.create).toHaveBeenCalledWith({ data: { name: "Projet", color: "#ef4444" } }));
    await waitFor(() => expect(state.attach).toHaveBeenCalledWith({ data: { ref: source, tagId: "created-tag", attached: true } }));
  });
  it("envoie le document vers le pipeline MaillyTicket choisi", async () => {
    mount(<SendToMenu sourceRef={source} />);
    const trigger = screen.getByRole("button", { name: "Envoyer vers…" });
    await waitFor(() => expect(trigger).toBeEnabled());
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    fireEvent.click(await screen.findByRole("menuitem", { name: "MaillyTicket" }));
    fireEvent.click(await screen.findByRole("button", { name: "Assistance" }));
    await waitFor(() => expect(state.dispatch).toHaveBeenCalledWith({ data: { source, destination: "maillyticket", pipelineId: "pipeline-id" } }));
  });
});
