import { loadEntries, type ContentEntry } from './content';

const fetchTalks = (): Promise<ContentEntry[]> =>
	loadEntries('talks', import.meta.glob('/src/content/talks/*.md'));

export default fetchTalks;
