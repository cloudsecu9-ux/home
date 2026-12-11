import { useEffect } from "react";

type Props = { title: string; description: string };

export default function Seo({ title, description }: Props) {
  useEffect(() => {
    document.title = `${title} | 시큐엔진`;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    meta?.setAttribute("content", description);
    ogTitle?.setAttribute("content", `${title} | 시큐엔진`);
    ogDescription?.setAttribute("content", description);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [title, description]);
  return null;
}
