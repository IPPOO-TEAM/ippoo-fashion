import React from "react";
import { buildUnsplashSrcSet } from "../utils/africanImages";

type SmartImageProps = Omit<React.ImgHTMLAttributes<HTMLImageElement>, "loading"> & {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  fallback?: string;
};

const DEFAULT_FALLBACK =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'><rect width='100%25' height='100%25' fill='%23F5F0EB'/><text x='50%25' y='50%25' fill='%236B6355' font-family='sans-serif' font-size='14' text-anchor='middle' dominant-baseline='middle'>Image indisponible</text></svg>";

export function SmartImage({
  src,
  alt,
  priority = false,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  fallback = DEFAULT_FALLBACK,
  onError,
  ...rest
}: SmartImageProps) {
  const [errored, setErrored] = React.useState(false);
  const srcSet = !errored ? buildUnsplashSrcSet(src) : "";

  return (
    <img
      src={errored ? fallback : src}
      srcSet={srcSet || undefined}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      onError={(e) => {
        if (!errored) setErrored(true);
        onError?.(e);
      }}
      {...rest}
    />
  );
}
