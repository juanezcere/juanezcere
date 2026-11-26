import type { ITaxonomyRepository } from '../../domain/repositories/taxonomy_repository';
import type { Taxonomy } from '../../domain/entities';
import { DataLoadError } from '../../errors/data_load_error';
import { fetchJson } from '../http/fetch_json';
import { publicAssetUrl } from '../http/public_asset_url';
import { parseTaxonomy } from './json_validators';

export class JsonTaxonomyRepository implements ITaxonomyRepository {
  private cache: Promise<Taxonomy> | null = null;

  constructor(private readonly url = publicAssetUrl('taxonomy.json')) {}

  getTaxonomy(): Promise<Taxonomy> {
    if (!this.cache) {
      this.cache = fetchJson(this.url)
        .then((payload) => parseTaxonomy(payload))
        .catch((error: unknown) => {
          this.cache = null;
          throw error instanceof DataLoadError
            ? error
            : new DataLoadError(`Could not load taxonomy from ${this.url}.`, {
                cause: error,
              });
        });
    }

    return this.cache;
  }
}
