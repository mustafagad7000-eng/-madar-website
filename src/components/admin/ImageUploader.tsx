'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function ImageUploader({
  existingImages = [],
}: {
  existingImages?: { id: string; url: string }[];
}) {
  const [removedIds, setRemovedIds] = useState<Set<string>>(new Set());
  const [newPreviews, setNewPreviews] = useState<string[]>([]);

  function toggleRemove(id: string) {
    setRemovedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function onFilesSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    setNewPreviews(files.map((f) => URL.createObjectURL(f)));
  }

  return (
    <div>
      {existingImages.length > 0 && (
        <div className="mb-3 flex flex-wrap gap-3">
          {existingImages.map((img) => (
            <div key={img.id} className="relative">
              <div
                className={
                  'relative h-24 w-24 overflow-hidden rounded-lg border-2 ' +
                  (removedIds.has(img.id) ? 'border-red-400 opacity-40' : 'border-brand-border')
                }
              >
                <Image src={img.url} alt="" fill sizes="96px" className="object-cover" />
              </div>
              <label className="mt-1 flex items-center justify-center gap-1 text-xs text-red-600">
                <input
                  type="checkbox"
                  name="removeImageIds"
                  value={img.id}
                  checked={removedIds.has(img.id)}
                  onChange={() => toggleRemove(img.id)}
                />
                حذف
              </label>
            </div>
          ))}
        </div>
      )}

      <input
        type="file"
        name="images"
        accept="image/*"
        multiple
        onChange={onFilesSelected}
        className="block w-full rounded-xl border border-dashed border-brand-border px-4 py-3 text-sm file:me-3 file:rounded-full file:border-0 file:bg-brand-navy file:px-4 file:py-2 file:text-white"
      />

      {newPreviews.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-3">
          {newPreviews.map((src, i) => (
            <div key={i} className="relative h-24 w-24 overflow-hidden rounded-lg border border-brand-sky">
              {/* eslint-disable-next-line @next/next/no-img-element -- blob: preview URLs aren't supported by next/image */}
              <img src={src} alt="" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
