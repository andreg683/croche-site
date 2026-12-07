import { useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

interface Props {
  label: string;
  blockKey: string;
  value: string;
  onChange: (url: string) => void;
}

export function ImageUploadField({ label, blockKey, value, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFile(file: File) {
    setUploading(true);
    setError(null);
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
    const path = `${blockKey}/${Date.now()}-${safeName}`;
    const { error: uploadError } = await supabase.storage
      .from("vivendo-ovos-images")
      .upload(path, file, { cacheControl: "3600", upsert: false });
    if (uploadError) {
      setError("Não foi possível enviar a imagem. Tente novamente.");
      setUploading(false);
      return;
    }
    const { data } = supabase.storage.from("vivendo-ovos-images").getPublicUrl(path);
    onChange(data.publicUrl);
    setUploading(false);
  }

  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      {value ? (
        <img
          src={value}
          alt={label}
          className="h-32 w-full max-w-xs rounded-md border border-border object-cover"
        />
      ) : (
        <div className="flex h-32 w-full max-w-xs items-center justify-center rounded-md border border-dashed border-border text-sm text-muted-foreground">
          Nenhuma imagem
        </div>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void handleFile(file);
          e.target.value = "";
        }}
      />
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
        >
          {uploading ? "Enviando..." : value ? "Trocar imagem" : "Escolher arquivo"}
        </Button>
        {value ? (
          <Button type="button" variant="ghost" size="sm" onClick={() => onChange("")}>
            Remover imagem
          </Button>
        ) : null}
      </div>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
}
