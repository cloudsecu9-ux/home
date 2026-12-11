type Props = { eyebrow?: string; title: string; description?: string; centered?: boolean };
export default function SectionHeading({ eyebrow, title, description, centered }: Props) {
  return <div className={`section-heading ${centered ? "section-heading--center" : ""}`}>{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h2>{title}</h2>{description && <p>{description}</p>}</div>;
}
