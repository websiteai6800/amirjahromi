export async function api(path, options = {}) {
  const { body, ...rest } = options;
  const res = await fetch(path, {
    credentials: 'include',
    ...rest,
    headers: body ? { 'Content-Type': 'application/json', ...(rest.headers || {}) } : rest.headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  let data = {};
  try {
    data = await res.json();
  } catch {
    data = {};
  }

  if (!res.ok) {
    const error = new Error(data.error || 'خطا در ارتباط با سرور');
    error.status = res.status;
    error.data = data;
    throw error;
  }
  return data;
}
