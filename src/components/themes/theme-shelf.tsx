import { useEffect, useState } from "react";
import {
  loadThemeIndex,
  themePreviewUrl,
  type ThemeIndexEntry,
} from "@/lib/themes-source";
import type { ThemesCopy } from "@/i18n/themes";

/** Homepage catalogue window; the full themes page owns detail navigation. */
export default function ThemeShelf({
  href,
  copy,
}: {
  href: string;
  copy: ThemesCopy;
}) {
  const [entries, setEntries] = useState<ThemeIndexEntry[]>([]);
  useEffect(() => {
    const controller = new AbortController();
    loadThemeIndex(controller.signal)
      .then(setEntries)
      .catch(() => {
        /* The catalogue link remains available. */
      });
    return () => controller.abort();
  }, []);
  return (
    <div className="theme-shelf">
      {entries.length > 0 && (
        <p>{copy.count.replace("{count}", String(entries.length))}</p>
      )}
      <ul>
        {entries
          .filter((entry) => themePreviewUrl(entry))
          .slice(0, 6)
          .map((entry) => (
            <li key={entry.id}>
              <a href={`${href}#${entry.id}`}>
                <img
                  src={themePreviewUrl(entry)}
                  alt=""
                  width="1024"
                  height="640"
                  loading="lazy"
                />
                <span>
                  {entry.name}
                  <span aria-hidden="true">↗</span>
                </span>
              </a>
            </li>
          ))}
      </ul>
      <a className="scene-link" href={href}>
        {copy.heading} ↗
      </a>
    </div>
  );
}
