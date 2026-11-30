type Buckets = Map<string, number[]>;

const BUCKET_LIMIT = 5000;

const buckets = (): Buckets => {
  const scope = globalThis as typeof globalThis & { cloudrikaBuckets?: Buckets };
  scope.cloudrikaBuckets ??= new Map();
  if (scope.cloudrikaBuckets.size > BUCKET_LIMIT) scope.cloudrikaBuckets.clear();
  return scope.cloudrikaBuckets;
};

export const allow = (key: string, limit: number, windowMs: number): boolean => {
  const now = Date.now();
  const store = buckets();
  const hits = (store.get(key) ?? []).filter((time) => now - time < windowMs);

  if (hits.length >= limit) {
    store.set(key, hits);
    return false;
  }

  hits.push(now);
  store.set(key, hits);
  return true;
};
