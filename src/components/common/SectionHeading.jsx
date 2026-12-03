export default function SectionHeading({ eyebrow, title, description, action }) {
 return <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div>{eyebrow&&<p className="eyebrow mb-2 text-[#9a805e]">{eyebrow}</p>}<h2 className="font-display text-3xl leading-tight sm:text-4xl">{title}</h2>{description&&<p className="mt-2 max-w-xl text-sm leading-6 text-[#77766f]">{description}</p>}</div>{action}</div>;
}
