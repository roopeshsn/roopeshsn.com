const DEPTHS = { h2: 2, h3: 3 };

function textOf(node) {
	if (node.type === 'text') return node.value;
	return (node.children ?? []).map(textOf).join('');
}

function collect(node, toc) {
	if (node.type === 'element' && DEPTHS[node.tagName] && node.properties?.id) {
		toc.push({
			id: String(node.properties.id),
			text: textOf(node).trim(),
			depth: DEPTHS[node.tagName]
		});
		return;
	}
	for (const child of node.children ?? []) collect(child, toc);
}

// Must run after rehype-slug so every heading already has an id.
export function toc() {
	return (tree, file) => {
		const items = [];
		collect(tree, items);
		file.data.fm = { ...file.data.fm, toc: items };
	};
}
