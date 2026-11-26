import type { LanguageCode } from './language';
import type { LocalizedTechnology } from './taxonomy';

export interface SocialLink {
  readonly id: string;
  readonly label: string;
  readonly url: string;
}

export interface UserProfileAvatarUrls {
  readonly light: string;
  readonly dark: string;
}

export interface UserProfileTranslation {
  readonly title: string;
  readonly bio: string;
  readonly description?: string;
}

export interface UserProfile {
  readonly name: string;
  readonly badge?: string;
  readonly avatarUrls: UserProfileAvatarUrls;
  readonly technologyIds: readonly string[];
  readonly translations: Readonly<Record<LanguageCode, UserProfileTranslation>>;
  readonly email?: string;
  readonly socialLinks?: readonly SocialLink[];
}

export interface LocalizedUserProfile
  extends Omit<UserProfile, 'translations' | 'technologyIds'> {
  readonly title: string;
  readonly bio: string;
  readonly description?: string;
  readonly stack: readonly LocalizedTechnology[];
}
