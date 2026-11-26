import { DEFAULT_LANGUAGE_CODE } from '../../domain/constants';
import type { LanguageCode, LocalizedText } from '../../domain/entities';

export function localizeLabel(text: LocalizedText, language: LanguageCode): string {
  return text[language] ?? text[DEFAULT_LANGUAGE_CODE];
}
