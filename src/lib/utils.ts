import { createCn } from "cn/config";

/**
 * Joins class names and resolves Tailwind conflicts (clsx + tailwind-merge).
 * It is taught the type scale in styles.css; otherwise it reads `text-caption`
 * as a colour and drops it next to `text-muted-foreground`.
 */
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "display",
            "headline",
            "title",
            "subtitle",
            "lead",
            "body",
            "callout",
            "caption",
          ],
        },
      ],
    },
  },
});
