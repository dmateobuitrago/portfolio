// Heading styles from biggest to smallest. Projects use different subsets of them
const TITLE_TYPES = ["section", "subtitle", "body"];

const slugify = (text) =>
  text
    .normalize("NFD")
    .toLowerCase()
    .replace(/[̀-ͯ'’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "section";

/**
 * Finds the headings in a project's `content`, in order.
 * `index` is the position of the item in `content`, `id` is unique in the page, and
 * `nested` is true for headings smaller than the biggest style the project uses.
 */
export const getHeadings = (content = []) => {
  const usedIds = new Set();

  const headings = content.flatMap((item, index) => {
    if (!item.title) return [];

    const slug = slugify(item.title);
    let id = slug;
    for (let n = 2; usedIds.has(id); n++) id = `${slug}-${n}`;
    usedIds.add(id);

    const rank = TITLE_TYPES.indexOf(item.titleType || "subtitle");
    return [{ id, index, title: item.title, rank }];
  });

  const topRank = Math.min(...headings.map(({ rank }) => rank));
  return headings.map(({ rank, ...heading }) => ({
    ...heading,
    nested: rank > topRank,
  }));
};
