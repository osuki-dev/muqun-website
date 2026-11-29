/**
 * The shape of Muqun's shared page copy, one object per locale.
 *
 * It lives here rather than in a client-bundled catalogue because it is only
 * read while server-rendering, so it costs a visitor nothing.
 *
 * Nothing here may describe a capability the products do not ship. Where the
 * app or Desktop has its own word for something, these files use that word.
 *
 * Naming rule, fixed across locales (it is what main has always shipped):
 *   - zh-CN, zh-TW and ja -> 牧群, also in "牧群 Desktop" and "牧群 Gateway"
 *   - all others -> Muqun
 * "Muqun Terminal" is the name macOS shows for the terminal program, so it
 * stays as it is in every language.
 * "Tailscale", "Gateway", "Osuki" and shell commands are product names and are
 * never translated. Neither are the theme pack names.
 */
export interface MuqunCopy {
  meta: {
    title: string;
    description: string;
  };
  hero: {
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
