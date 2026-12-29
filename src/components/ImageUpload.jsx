import { useState } from "react";
import { UploadCloud } from "lucide-react";
export default function ImageUpload({ onFile }) {
  const [url, setUrl] = useState("");
  const pick = (f) => {
    if (!f) return;
    if (f.size > 2 * 1024 * 1024) return alert("រូបភាពត្រូវតូចជាង 2MB");
    setUrl(URL.createObjectURL(f)); onFile?.(f);
  };
  return (
    <div className="flex gap-4">
      <label className="flex flex-1 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-sky-200 p-5 text-center text-xs text-slate-500"
        onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); pick(e.dataTransfer.files[0]); }}>
        <UploadCloud className="mb-1 text-brand" />Drag and drop an image here, or
        <span className="mt-2 rounded-md bg-brand px-3 py-1.5 font-semibold text-white">Choose File</span>
        <span className="mt-2">JPG, PNG or WebP (Max 2MB)</span>
        <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => pick(e.target.files[0])} />
      </label>
      <div className="grid size-28 shrink-0 place-items-center overflow-hidden rounded-xl bg-sky-100">
        {url && <img src={url} alt="" className="size-full object-cover" />}
      </div>
    </div>
  );
}