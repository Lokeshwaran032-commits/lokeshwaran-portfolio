
import { useEffect } from "react";

export default function SEO({ title, description }) {
  useEffect(() => {
    const siteName = "Lokeshwaran P. | Software Engineer";

    document.title = title
      ? `${title} | Lokeshwaran P.`
      : siteName;

    let descriptionTag = document.querySelector(
      'meta[name="description"]'
    );

    if (!descriptionTag) {
      descriptionTag = document.createElement("meta");
      descriptionTag.setAttribute("name", "description");
      document.head.appendChild(descriptionTag);
    }

    descriptionTag.setAttribute(
      "content",
      description ||
        "Explore Lokeshwaran P.'s software engineering portfolio, projects, skills and experience."
    );

    return () => {
      document.title = siteName;
    };
  }, [title, description]);

  return null;
}
