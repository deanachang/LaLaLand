import Pages from "../pages.ts";

export interface SearchItem {
  title: string;
  path: string;
  keywords: string; // extra searchable text, e.g. page content summary
}

function buildSearchIndex(): SearchItem[] {
  const index: SearchItem[] = [];

  Pages.forEach((item) => {
    if ("folder" in item && item.folder) {
      item.folder.forEach((subpage) => {
        if (subpage.path) {
          index.push({
            title: subpage.name,
            path: subpage.path,
            keywords: subpage.name.toLowerCase(),
          });
        }
      });
    } else if ("path" in item && item.path) {
      index.push({
        title: item.name,
        path: item.path,
        keywords: item.name.toLowerCase(),
      });
    }
  });

  return index;
}

export const searchIndex = buildSearchIndex();