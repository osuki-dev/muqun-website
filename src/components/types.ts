/**
 * The shapes the design-system components accept.
 *
 * Kept in one file so the content side has a single import for every prop
 * type, and so a rename here is a compile error there rather than a silently
 * ignored attribute.
 */

/** Which voice a band is in. See `layout.css` for what each one means. */
export type BandTone = 'cream' | 'recessed' | 'ink';

export type ContainerWidth = 'default' | 'narrow' | 'wide';

/** One entry in the chapter bar, the long pages' docked navigation. */
export interface StatusLineItem {
  /** The id of the section it scrolls to, without the `#`. */
  id: string;
  /** The chapter's name, in the reader's language. */
  label: string;
}

export interface LocaleOption {
  /** BCP-47 tag, e.g. `zh-TW`. */
  code: string;
  /** The language's name in that language. Never translated into English. */
  label: string;
  href: string;
}
