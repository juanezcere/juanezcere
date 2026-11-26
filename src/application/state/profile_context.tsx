import { useMemo, type ReactNode } from 'react';
import type { Taxonomy, UserProfile } from '../../domain/entities';
import { localizeProfile } from '../use_cases';
import { ProfileContext } from './profile_scope';
import { useSettings } from './settings_scope';

interface ProfileProviderProps {
  readonly profile: UserProfile;
  readonly taxonomy: Taxonomy;
  readonly children: ReactNode;
}

export function ProfileProvider({ profile, taxonomy, children }: ProfileProviderProps) {
  const { settings } = useSettings();
  const localizedProfile = useMemo(
    () => localizeProfile(profile, settings.language, taxonomy),
    [profile, settings.language, taxonomy],
  );

  return <ProfileContext.Provider value={localizedProfile}>{children}</ProfileContext.Provider>;
}
