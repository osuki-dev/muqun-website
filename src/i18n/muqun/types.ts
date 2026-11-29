/**
 * The shape of Muqun's shared page copy, one object per locale.
 *
 * It lives here rather than in a client-bundled catalogue because it is only
 * read while server-rendering, so it costs a visitor nothing.
 *
 * Nothing here may describe a capability the products do not ship. Where the
 * app or Desktop has its own word for something, these files use that word.
 *
 * Naming rule, fixed across locales:
 *   - zh-TW  -> 牧群
 *   - ja     -> 牧群（ぼくぐん）
 *   - all others -> Muqun
 * "Tailscale", "Gateway", "Osuki" and shell commands are product names and are
 * never translated. Neither are the theme pack names.
 */
export interface MuqunCopy {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    /** Sits above the Gateway install command. */
    installLabel: string;
    copiedLabel: string;
    /** Accessible name of the film's play control. */
    videoPlayLabel: string;
  };
  setup: {
    paneLabel: string;
    openSourceLink: string;
  };
  /** Stands where the App Store button stands while the app is in review. */
  review: {
    status: string;
  };
  delight: {
    paneLabel: string;
    heading: string;
  };
  promise: {
    paneLabel: string;
    lines: string[];
    link: string;
  };
  footer: {
    heading: string;
    appStore: string;
    googlePlay: string;
    support: string;
  };
}
