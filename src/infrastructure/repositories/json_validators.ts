import { LANGUAGES, TAXONOMY_ICON_NAMES } from '../../domain/constants';
import type {
  LanguageCode,
  LocalizedText,
  Project,
  ProjectTranslation,
  SocialLink,
  Taxonomy,
  UserProfile,
  UserProfileTranslation,
} from '../../domain/entities';
import { DataLoadError } from '../../errors/data_load_error';

const HEX_COLOR_PATTERN = /^#[0-9a-fA-F]{6}$/;

interface TaxonomyEntry {
  readonly id: string;
  readonly icon: string;
  readonly color: string;
  readonly translations: LocalizedText;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readString(record: Record<string, unknown>, key: string, path: string): string {
  const value = record[key];

  if (typeof value !== 'string' || value.trim() === '') {
    throw new DataLoadError(`Expected a non-empty string at ${path}.${key}.`);
  }

  return value;
}

function readOptionalString(
  record: Record<string, unknown>,
  key: string,
  path: string,
): string | undefined {
  const value = record[key];

  if (value === undefined) {
    return undefined;
  }

  if (typeof value !== 'string') {
    throw new DataLoadError(`Expected a string at ${path}.${key}.`);
  }

  return value;
}

function readOptionalUrl(
  record: Record<string, unknown>,
  key: string,
  path: string,
): string | undefined {
  const value = readOptionalString(record, key, path);

  if (value === undefined) {
    return undefined;
  }

  try {
    const url = new URL(value);

    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      throw new Error('Unsupported protocol.');
    }
  } catch {
    throw new DataLoadError(`Expected an HTTP(S) URL at ${path}.${key}.`);
  }

  return value;
}

function readBoolean(record: Record<string, unknown>, key: string, path: string): boolean {
  const value = record[key];

  if (typeof value !== 'boolean') {
    throw new DataLoadError(`Expected a boolean at ${path}.${key}.`);
  }

  return value;
}

function readOptionalBoolean(
  record: Record<string, unknown>,
  key: string,
  path: string,
): boolean | undefined {
  const value = record[key];

  if (value === undefined) {
    return undefined;
  }

  if (typeof value !== 'boolean') {
    throw new DataLoadError(`Expected a boolean at ${path}.${key}.`);
  }

  return value;
}

function readOptionalNumber(
  record: Record<string, unknown>,
  key: string,
  path: string,
): number | undefined {
  const value = record[key];

  if (value === undefined) {
    return undefined;
  }

  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new DataLoadError(`Expected a number at ${path}.${key}.`);
  }

  return value;
}

function readIdArray(
  value: unknown,
  path: string,
  allowedIds: ReadonlySet<string>,
): readonly string[] {
  if (!Array.isArray(value) || value.some((item) => typeof item !== 'string')) {
    throw new DataLoadError(`Expected an array of ids at ${path}.`);
  }

  const unknownId = value.find((item: string) => !allowedIds.has(item));

  if (unknownId) {
    throw new DataLoadError(`Unknown id "${unknownId}" at ${path}.`);
  }

  if (new Set(value).size !== value.length) {
    throw new DataLoadError(`Duplicate ids at ${path}.`);
  }

  return value;
}

function readColor(record: Record<string, unknown>, key: string, path: string): string {
  const value = readString(record, key, path);

  if (!HEX_COLOR_PATTERN.test(value)) {
    throw new DataLoadError(`Expected a six-digit hex color at ${path}.${key}.`);
  }

  return value;
}

function readIcon(record: Record<string, unknown>, path: string): string {
  const value = readString(record, 'icon', path);

  if (!(TAXONOMY_ICON_NAMES as readonly string[]).includes(value)) {
    throw new DataLoadError(`Unknown icon "${value}" at ${path}.icon.`);
  }

  return value;
}

function readLocalizedText(value: unknown, path: string): LocalizedText {
  if (!isRecord(value)) {
    throw new DataLoadError(`Expected an object at ${path}.`);
  }

  const entries = LANGUAGES.map(
    ({ code }) => [code, readString(value, code, path)] as const,
  );

  return Object.fromEntries(entries) as LocalizedText;
}

function readTaxonomyEntry(value: unknown, path: string): TaxonomyEntry {
  if (!isRecord(value)) {
    throw new DataLoadError(`Expected an object at ${path}.`);
  }

  return {
    id: readString(value, 'id', path),
    icon: readIcon(value, path),
    color: readColor(value, 'color', path),
    translations: readLocalizedText(value.translations, `${path}.translations`),
  };
}

function readTaxonomyEntries(value: unknown, label: string): readonly TaxonomyEntry[] {
  if (!Array.isArray(value)) {
    throw new DataLoadError(`${label} payload must be a JSON array.`);
  }

  const entries = value.map((item, index) => readTaxonomyEntry(item, `${label}[${index}]`));
  const uniqueIds = new Set(entries.map((entry) => entry.id));

  if (uniqueIds.size !== entries.length) {
    throw new DataLoadError(`Duplicate ids in ${label}.`);
  }

  return entries;
}

function readTranslation(value: unknown, path: string): ProjectTranslation {
  if (!isRecord(value)) {
    throw new DataLoadError(`Expected an object at ${path}.`);
  }

  return {
    title: readString(value, 'title', path),
    shortDescription: readString(value, 'shortDescription', path),
    longDescription: readString(value, 'longDescription', path),
  };
}

function readTranslations(value: unknown, path: string): Record<LanguageCode, ProjectTranslation> {
  if (!isRecord(value)) {
    throw new DataLoadError(`Expected an object at ${path}.`);
  }

  const entries = LANGUAGES.map(
    ({ code }) => [code, readTranslation(value[code], `${path}.${code}`)] as const,
  );

  return Object.fromEntries(entries) as Record<LanguageCode, ProjectTranslation>;
}

function readProfileTranslation(value: unknown, path: string): UserProfileTranslation {
  if (!isRecord(value)) {
    throw new DataLoadError(`Expected an object at ${path}.`);
  }

  return {
    title: readString(value, 'title', path),
    bio: readString(value, 'bio', path),
    description: readOptionalString(value, 'description', path),
  };
}

function readProfileTranslations(
  value: unknown,
  path: string,
): Record<LanguageCode, UserProfileTranslation> {
  if (!isRecord(value)) {
    throw new DataLoadError(`Expected an object at ${path}.`);
  }

  const entries = LANGUAGES.map(
    ({ code }) => [code, readProfileTranslation(value[code], `${path}.${code}`)] as const,
  );

  return Object.fromEntries(entries) as Record<LanguageCode, UserProfileTranslation>;
}

function readProject(
  value: unknown,
  path: string,
  categoryIds: ReadonlySet<string>,
  technologyIds: ReadonlySet<string>,
): Project {
  if (!isRecord(value)) {
    throw new DataLoadError(`Expected an object at ${path}.`);
  }

  return {
    id: readString(value, 'id', path),
    translations: readTranslations(value.translations, `${path}.translations`),
    categoryIds: readIdArray(value.categoryIds, `${path}.categoryIds`, categoryIds),
    technologyIds: readIdArray(value.technologyIds, `${path}.technologyIds`, technologyIds),
    imageUrl: readString(value, 'imageUrl', path),
    featured: readBoolean(value, 'featured', path),
    private: readOptionalBoolean(value, 'private', path),
    year: readOptionalNumber(value, 'year', path),
    repositoryUrl: readOptionalUrl(value, 'repositoryUrl', path),
    demoUrl: readOptionalUrl(value, 'demoUrl', path),
  };
}

function readSocialLink(value: unknown, path: string): SocialLink {
  if (!isRecord(value)) {
    throw new DataLoadError(`Expected an object at ${path}.`);
  }

  return {
    id: readString(value, 'id', path),
    label: readString(value, 'label', path),
    url: readString(value, 'url', path),
  };
}

function readOptionalSocialLinks(value: unknown, path: string): readonly SocialLink[] | undefined {
  if (value === undefined) {
    return undefined;
  }

  if (!Array.isArray(value)) {
    throw new DataLoadError(`Expected an array at ${path}.`);
  }

  return value.map((item, index) => readSocialLink(item, `${path}[${index}]`));
}

export function parseTaxonomy(payload: unknown): Taxonomy {
  if (!isRecord(payload)) {
    throw new DataLoadError('Taxonomy payload must be a JSON object.');
  }

  return {
    categories: readTaxonomyEntries(payload.categories, 'taxonomy.categories'),
    technologies: readTaxonomyEntries(payload.technologies, 'taxonomy.technologies'),
  };
}

export function parseProjects(payload: unknown, taxonomy: Taxonomy): readonly Project[] {
  if (!Array.isArray(payload)) {
    throw new DataLoadError('Projects payload must be a JSON array.');
  }

  const categoryIds = new Set(taxonomy.categories.map((category) => category.id));
  const technologyIds = new Set(taxonomy.technologies.map((technology) => technology.id));

  return payload.map((item, index) =>
    readProject(item, `projects[${index}]`, categoryIds, technologyIds),
  );
}

export function parseUserProfile(payload: unknown, taxonomy: Taxonomy): UserProfile {
  if (!isRecord(payload)) {
    throw new DataLoadError('Profile payload must be a JSON object.');
  }

  const avatarUrls = payload.avatarUrls;

  if (!isRecord(avatarUrls)) {
    throw new DataLoadError('Expected an object at profile.avatarUrls.');
  }

  const technologyIds = new Set(taxonomy.technologies.map((technology) => technology.id));

  return {
    name: readString(payload, 'name', 'profile'),
    badge: readOptionalString(payload, 'badge', 'profile'),
    avatarUrls: {
      light: readString(avatarUrls, 'light', 'profile.avatarUrls'),
      dark: readString(avatarUrls, 'dark', 'profile.avatarUrls'),
    },
    technologyIds: readIdArray(payload.technologyIds, 'profile.technologyIds', technologyIds),
    translations: readProfileTranslations(payload.translations, 'profile.translations'),
    email: readOptionalString(payload, 'email', 'profile'),
    socialLinks: readOptionalSocialLinks(payload.socialLinks, 'profile.socialLinks'),
  };
}
