import { Fragment } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DeadlineField } from "./DeadlineField";
import { ImageUploadField } from "./ImageUploadField";
import { emptyItem, type FieldDef, type Json } from "@/lib/blocks";

interface FieldsProps {
  blockKey: string;
  fields: FieldDef[];
  value: Record<string, Json>;
  onChange: (next: Record<string, Json>) => void;
  depth?: number;
}

export function FieldsEditor({ blockKey, fields, value, onChange, depth = 0 }: FieldsProps) {
  const setField = (name: string, fieldValue: Json) => {
    onChange({ ...value, [name]: fieldValue });
  };

  return (
    <div className="space-y-5">
      {fields.map((field) => {
        const current = value[field.name];

        if (field.type === "image") {
          return (
            <ImageUploadField
              key={field.name}
              label={field.label}
              blockKey={blockKey}
              value={typeof current === "string" ? current : ""}
              onChange={(url) => setField(field.name, url)}
            />
          );
        }

        if (field.type === "deadline") {
          return (
            <DeadlineField
              key={field.name}
              label={field.label}
              value={typeof current === "string" ? current : ""}
              onChange={(next) => setField(field.name, next)}
            />
          );
        }

        if (field.type === "stringlist") {
          const items = Array.isArray(current)
            ? (current as Json[]).map((v) =>
                typeof v === "string"
                  ? v
                  : typeof (v as Record<string, Json>)?.["text"] === "string"
                    ? ((v as Record<string, Json>)["text"] as string)
                    : "",
              )
            : [];
          return (
            <div key={field.name} className="space-y-2 rounded-lg border border-border p-3">
              <Label className="text-sm font-semibold">{field.label}</Label>
              {items.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Input
                    value={item}
                    onChange={(e) => {
                      const next = items.map((it, i) => (i === index ? e.target.value : it));
                      setField(field.name, next as unknown as Json);
                    }}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      setField(
                        field.name,
                        items.filter((_, i) => i !== index) as unknown as Json,
                      )
                    }
                  >
                    Remover
                  </Button>
                </div>
              ))}
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => setField(field.name, [...items, ""] as unknown as Json)}
              >
                Adicionar item
              </Button>
            </div>
          );
        }

        if (field.type === "list") {

          const items = Array.isArray(current) ? (current as Record<string, Json>[]) : [];
          const itemFields = field.fields ?? [];
          return (
            <div key={field.name} className="space-y-3 rounded-lg border border-border p-3">
              <Label className="text-base font-semibold">{field.label}</Label>
              {items.map((item, index) => (
                <div key={index} className="space-y-3 rounded-md bg-muted/40 p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-muted-foreground">
                      {field.itemLabel ?? "Item"} {index + 1}
                    </span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        const next = items.filter((_, i) => i !== index);
                        setField(field.name, next as unknown as Json);
                      }}
                    >
                      Remover {field.itemLabel?.toLowerCase() ?? "item"}
                    </Button>

                  </div>
                  <FieldsEditor
                    blockKey={blockKey}
                    fields={itemFields}
                    value={item ?? {}}
                    depth={depth + 1}
                    onChange={(nextItem) => {
                      const next = items.map((it, i) => (i === index ? nextItem : it));
                      setField(field.name, next as unknown as Json);
                    }}
                  />
                </div>
              ))}
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() =>
                  setField(field.name, [...items, emptyItem(itemFields)] as unknown as Json)
                }
              >
                Adicionar {field.itemLabel?.toLowerCase() ?? "item"}

              </Button>
            </div>
          );
        }

        const textValue = typeof current === "string" ? current : "";
        const id = `${blockKey}-${depth}-${field.name}`;
        return (
          <Fragment key={field.name}>
            <div className="space-y-2">
              <Label htmlFor={id}>{field.label}</Label>
              {field.type === "textarea" ? (
                <Textarea
                  id={id}
                  rows={4}
                  value={textValue}
                  onChange={(e) => setField(field.name, e.target.value)}
                />
              ) : (
                <Input
                  id={id}
                  value={textValue}
                  onChange={(e) => setField(field.name, e.target.value)}
                />
              )}
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}
