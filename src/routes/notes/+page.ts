import fetchNotes from '../../utils/fetchNotes';

export async function load() {
	return { res: await fetchNotes() };
}
