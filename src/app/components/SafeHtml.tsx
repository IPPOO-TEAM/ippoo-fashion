import React from "react";
import DOMPurify from "dompurify";

/**
 * SafeHtml - Composant anti-XSS avec DOMPurify
 *
 * IMPORTANT: Utiliser pour TOUT contenu HTML dynamique :
 * - Contenu CMS saisi par les admins
 * - Données API externes
 * - Input utilisateur (commentaires, bio, etc.)
 *
 * Pour les entités HTML statiques dans le code source (é, è, etc.),
 * dangerouslySetInnerHTML est acceptable car le contenu est trusté.
 */

type SafeHtmlProps = {
  html: string;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  style?: React.CSSProperties;
  // Allow links/images by default. Override to lock down further.
  allowedTags?: string[];
  allowedAttrs?: string[];
};

export function SafeHtml({
  html,
  as: Tag = "span",
  className,
  style,
  allowedTags,
  allowedAttrs,
}: SafeHtmlProps) {
  const config: import("dompurify").Config = {
    USE_PROFILES: { html: true },
    FORBID_TAGS: ["script", "style", "iframe", "object", "embed", "form"],
    FORBID_ATTR: ["onerror", "onload", "onclick", "onmouseover", "onfocus", "onblur"],
    ...(allowedTags ? { ALLOWED_TAGS: allowedTags } : {}),
    ...(allowedAttrs ? { ALLOWED_ATTR: allowedAttrs } : {}),
  };
  const clean = DOMPurify.sanitize(html, config) as unknown as string;
  return (
    <Tag
      className={className}
      style={style}
      dangerouslySetInnerHTML={{ __html: clean }}
    />
  );
}
