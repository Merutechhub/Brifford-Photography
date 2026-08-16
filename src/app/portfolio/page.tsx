import PortfolioClient from "@/components/portfolio/PortfolioClient";
import { getCategories, getProjects } from "@/actions/portfolio";
import { getSiteSettings } from "@/actions/settings";

export const dynamic = 'force-dynamic';

export const metadata = {
  title: "Portfolio | Brifford Photography",
  description: "View our portfolio of categories and projects.",
};

export default async function PortfolioPage() {
  const [{ data: categories }, { data: projects }, settings] = await Promise.all([
    getCategories(),
    getProjects({ published: true }),
    getSiteSettings(),
  ]);

  return (
    <PortfolioClient categories={categories || []} projects={projects || []} settings={settings} />
  );
}
