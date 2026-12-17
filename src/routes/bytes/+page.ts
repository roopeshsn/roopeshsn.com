import fetchBytes from '../../utils/fetchBytes';

export async function load() {
	return { res: await fetchBytes() };
}
