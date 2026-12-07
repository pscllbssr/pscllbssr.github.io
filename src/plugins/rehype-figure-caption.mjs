// Turns paragraphs that contain only an image with a title
// (![alt](src "Caption")) into <figure><img><figcaption>Caption</figcaption></figure>.
// The title attribute is removed to avoid a duplicate hover tooltip.

const isWhitespace = (node) => node.type === 'text' && !node.value.trim();

export default function rehypeFigureCaption() {
  const walk = (node) => {
    if (!node.children) return;
    node.children = node.children.map((child) => {
      if (child.type === 'element' && child.tagName === 'p') {
        const content = child.children.filter((c) => !isWhitespace(c));
        const img = content[0];
        const caption = img?.properties?.title;
        if (
          content.length === 1 &&
          img.type === 'element' &&
          img.tagName === 'img' &&
          typeof caption === 'string' &&
          caption.trim()
        ) {
          const { title, ...rest } = img.properties;
          return {
            type: 'element',
            tagName: 'figure',
            properties: {},
            children: [
              { ...img, properties: rest },
              {
                type: 'element',
                tagName: 'figcaption',
                properties: {},
                children: [{ type: 'text', value: caption.trim() }],
              },
            ],
          };
        }
      }
      walk(child);
      return child;
    });
  };
  return walk;
}
