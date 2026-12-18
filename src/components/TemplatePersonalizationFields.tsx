import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { PersonalizationField } from "@/lib/template-personalization";

export function TemplatePersonalizationFields({
  fields,
  values,
  onChange,
}: {
  fields: PersonalizationField[];
  values: Record<string, string>;
  onChange: (key: string, value: string) => void;
}) {
  const inputs = useRef<Record<string, HTMLInputElement | HTMLTextAreaElement | null>>({});
  return (
    <div className="space-y-4">
      {fields.map((field) => {
        const value = values[field.key] ?? field.value;
        const id = `personalize-${field.key}`;
        const insert = (key: string) => {
          const input = inputs.current[field.key];
          const start = input?.selectionStart ?? value.length;
          const end = input?.selectionEnd ?? start;
          const tag = `{{${key}}}`;
          onChange(field.key, value.slice(0, start) + tag + value.slice(end));
          requestAnimationFrame(() => {
            input?.focus();
            input?.setSelectionRange(start + tag.length, start + tag.length);
          });
        };
        return (
          <div key={field.key} className="space-y-1.5">
            <Label htmlFor={id}>{field.label}</Label>
            {field.kind === "select" ? (
              <Select value={value} onValueChange={(v) => onChange(field.key, v)}>
                <SelectTrigger id={id}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {field.options?.map((o) => (
                    <SelectItem key={o.value} value={o.value}>
                      {o.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : field.kind === "textarea" ? (
              <Textarea
                id={id}
                ref={(el) => {
                  inputs.current[field.key] = el;
                }}
                rows={5}
                required={!field.optional}
                maxLength={4000}
                value={value}
                onChange={(e) => onChange(field.key, e.target.value)}
              />
            ) : (
              <Input
                id={id}
                ref={(el) => {
                  inputs.current[field.key] = el;
                }}
                type={field.kind === "number" ? "number" : "text"}
                required={!field.optional}
                min={field.min}
                max={field.max}
                maxLength={500}
                value={value}
                onChange={(e) => onChange(field.key, e.target.value)}
              />
            )}
            {field.variables && field.variables.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {field.variables.map((key) => (
                  <Button
                    type="button"
                    key={key}
                    variant="outline"
                    size="sm"
                    className="h-7 text-xs"
                    onClick={() => insert(key)}
                  >{`{{${key}}}`}</Button>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
