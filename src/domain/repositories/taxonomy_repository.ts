import type { Taxonomy } from '../entities';

export interface ITaxonomyRepository {
  getTaxonomy(): Promise<Taxonomy>;
}
