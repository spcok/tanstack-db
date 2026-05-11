import { PGlite } from '@electric-sql/pglite';
import { createCollection } from '@tanstack/db';
import { electricCollectionOptions } from '@tanstack/electric-db-collection';
import { AnimalSchema } from './schemas';

const pglite = new PGlite('idb://koa-local-db');

export const animals = createCollection({
  schema: AnimalSchema,
  getKey: (animal) => animal.id,
  sync: electricCollectionOptions({
    schema: AnimalSchema,
    shapeOptions: {
      url: 'https://xwtau3dj2gas.share.zrok.io',
      table: 'animals',
    },
  }),
});

export const db = {
  pglite,
  collections: {
    animals,
  },
};
