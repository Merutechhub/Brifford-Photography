import { getFilmById } from "@/actions/films";
import { notFound } from "next/navigation";
import EditFilmForm from "./EditFilmForm";

export default async function AdminEditFilmPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { data: film, error } = await getFilmById(id);

  if (!film || error) {
    notFound();
  }

  return <EditFilmForm film={film} />;
}
