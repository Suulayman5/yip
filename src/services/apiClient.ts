export async function apiGet<T>(_path: string): Promise<T> {
  return Promise.resolve(undefined as T);
}

export async function apiPost<T>(_path: string, _body: unknown): Promise<T> {
  return Promise.resolve(undefined as T);
}
