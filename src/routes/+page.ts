import fetchBytes from '../utils/fetchBytes';

export async function load() {
	const res = await fetchBytes();
	return { recentBytes: res.slice(0, 3) };
}
