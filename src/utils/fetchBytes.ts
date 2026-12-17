import { loadEntries, type ContentEntry } from './content';

const fetchBytes = (): Promise<ContentEntry[]> =>
	loadEntries('bytes', import.meta.glob('/src/content/bytes/*.md'));

export default fetchBytes;
