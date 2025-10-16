import { createClient } from 'next-sanity';

export const client = createClient({
  projectId: 'ijpx3des',
  dataset: 'production',
  apiVersion: '2025-10-17',
  useCdn: true,
});