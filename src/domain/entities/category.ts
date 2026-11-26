import type { LanguageCode } from './language';

export interface Category {
  readonly id: string;
  readonly icon: string;
  readonly color: string;
  readonly translations: Readonly<Record<LanguageCode, string>>;
}
