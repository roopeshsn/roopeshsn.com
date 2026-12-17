import { loadPost } from '../../../utils/content';

export const load = ({ params }: { params: { slug: string } }) =>
	loadPost(() => import(`../../../content/bytes/${params.slug}.md`));
