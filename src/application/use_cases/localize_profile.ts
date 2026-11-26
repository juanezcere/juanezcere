import { DEFAULT_LANGUAGE_CODE } from '../../domain/constants';
import type { LanguageCode, LocalizedUserProfile, Taxonomy, UserProfile } from '../../domain/entities';
import { localizeTechnologies } from './localize_taxonomy';

export function localizeProfile(
  profile: UserProfile,
  language: LanguageCode,
  taxonomy: Taxonomy,
): LocalizedUserProfile {
  const fallback = profile.translations[DEFAULT_LANGUAGE_CODE];
  const translation = profile.translations[language] ?? fallback;

  return {
    name: profile.name,
    badge: profile.badge,
    avatarUrls: profile.avatarUrls,
    stack: localizeTechnologies(profile.technologyIds, taxonomy, language),
    email: profile.email,
    socialLinks: profile.socialLinks,
    title: translation.title,
    bio: translation.bio,
    description: translation.description ?? fallback.description,
  };
}
