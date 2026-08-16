import PortfolioClient from "@/components/portfolio/PortfolioClient";
import { getCategories, getProjects } from "@/actions/portfolio";
import { getSiteSettings } from "@/actions/settings";

export const dynamic = 'force-dynamic';

export const metadata = {
  title: "Portfolio | Brifford Photography",
  description: "View our portfolio of categories and projects.",
};

export default async function PortfolioPage() {
  const { data: categories } = await getCategories();
  const { data: projects } = await getProjects({ published: true });
  const settings = await getSiteSettings();

  return (
    <PortfolioClient categories={categories || []} projects={projects || []} settings={settings} />
  );
}
