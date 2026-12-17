type Entry = { meta: { createdAt: string } };

const sortDate = (a: Entry, b: Entry): number => {
	return new Date(b.meta.createdAt).getTime() - new Date(a.meta.createdAt).getTime();
};

export default sortDate;
