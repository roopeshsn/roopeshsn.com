import { loadEntries, type ContentEntry } from './content';

const fetchNotes = (): Promise<ContentEntry[]> =>
	loadEntries('notes', import.meta.glob('/src/content/notes/*.md'));

export default fetchNotes;
