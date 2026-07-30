import PortfolioClient from "@/components/portfolio/PortfolioClient";
import { getCategories } from "@/actions/portfolio";

export const metadata = {
  title: "Portfolio | Brifford Photography",
  description: "View our portfolio of categories and projects.",
};

export default async function PortfolioPage() {
  const { data: categories } = await getCategories();

  return (
    <PortfolioClient categories={categories || []} />
  );
}
