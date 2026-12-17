export type Project = {
	name: string;
	description: string;
	url: string;
	demo?: string;
	language?: string;
};

export const projects: Project[] = [
	{
		name: 'bgp',
		description: 'Writing some parts of the BGP protocol for educational purposes.',
		url: 'https://github.com/roopeshsn/bgp',
		language: 'C++'
	},
	{
		name: 'ip-prefix-trie-visualizer',
		description:
			'Visualizes IP prefix tries in the browser. The trie code is C++ compiled to WebAssembly without Emscripten.',
		url: 'https://github.com/roopeshsn/ip-prefix-trie-visualizer',
		demo: 'https://ip-prefix-trie-visualization.roopeshsn.com/',
		language: 'C++, WebAssembly, JavaScript'
	},
	{
		name: 'netmap',
		description:
			'Netmap stands for Network Mapper, a tool that maps your inventory of network devices and creates a graph to visualize.',
		url: 'https://github.com/opennetworktools/netmap',
		language: 'Go'
	}
];
