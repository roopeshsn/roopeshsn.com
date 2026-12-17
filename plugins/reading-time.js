const WORDS_PER_MINUTE = 200;

function countWords(node) {
	// Code blocks are skimmed rather than read, and raw html is markup, not prose.
	if (node.type === 'code' || node.type === 'html') return 0;
	if (typeof node.value === 'string') {
		return node.value.split(/\s+/).filter(Boolean).length;
	}
	return (node.children ?? []).reduce((sum, child) => sum + countWords(child), 0);
}

export function readingTime() {
	return (tree, file) => {
		const minutes = Math.max(1, Math.ceil(countWords(tree) / WORDS_PER_MINUTE));
		file.data.fm = { ...file.data.fm, readingTime: minutes };
	};
}
