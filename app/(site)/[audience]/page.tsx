import { notFound } from "next/navigation";
import AudiencePage from "@/components/AudiencePage";
import { AUDIENCE_PAGES, getAudience } from "@/data/audiences";
import { pageMeta } from "@/lib/meta";

type Params = Promise<{ audience: string }>;

// Only the audience pages in data/audiences.tsx exist; anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return AUDIENCE_PAGES.map((a) => ({ audience: a.slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const a = getAudience((await params).audience);
  return a ? pageMeta(`GCODE for ${a.name}`, a.lead, `/${a.slug}`) : {};
}

export default async function Page({ params }: { params: Params }) {
  const a = getAudience((await params).audience);
  if (!a) notFound();
  return <AudiencePage a={a} />;
}
