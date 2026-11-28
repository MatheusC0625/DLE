import { useState } from "react";

export function PortraitAvatar({
  name,
  src,
  size = 56,
}: {
  name: string;
  src?: string;
  size?: number;
}) {
  const [errored, setErrored] = useState(false);
  const showImage = !!src && !errored;

  return (
    <div
      className="group relative shrink-0 overflow-hidden rounded-lg border border-neutral-700 bg-neutral-800"
      style={{ width: size, height: size }}
    >
      {showImage ? (
        <img
          src={src}
          alt={name}
          onError={() => setErrored(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-lg font-semibold text-neutral-400">
          {name.charAt(0).toUpperCase()}
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/80 px-1 text-center text-[10px] font-medium leading-tight text-white opacity-0 transition-opacity group-hover:opacity-100">
        {name}
      </div>
    </div>
  );
}
