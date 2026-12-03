import { auth } from './firebase';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export async function invokeCommerce(body) {
  const user = auth.currentUser;
  if (!user) throw new Error('Please sign in again.');
  if (!supabaseUrl || !supabaseKey) throw new Error('STYLORA commerce service is not configured.');
  const token = await user.getIdToken();
  const response = await fetch(supabaseUrl + '/functions/v1/commerce-api', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: supabaseKey,
      Authorization: 'Bearer ' + token,
    },
    body: JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || 'Commerce request failed.');
  return data;
}