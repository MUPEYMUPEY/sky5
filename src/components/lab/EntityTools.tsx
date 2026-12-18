import type { EntityRef } from "@/lib/lab-entities";
import { LinkedEntitiesWidget } from "./LinkedEntitiesWidget";
import { SendToMenu } from "./SendToMenu";
import { TagBadgePicker } from "./TagBadgePicker";

export function EntityTools({ entity }: { entity: EntityRef & { title?: string } }) {
  return <section className="min-w-0 space-y-4 border-t pt-4"><div className="flex flex-wrap items-center gap-2"><SendToMenu sourceRef={entity} /><TagBadgePicker ref={entity} /></div><LinkedEntitiesWidget ref={entity} /></section>;
}
