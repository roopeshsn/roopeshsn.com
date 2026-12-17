import fetchTalks from '../../utils/fetchTalks';

export async function load() {
	return { res: await fetchTalks() };
}
