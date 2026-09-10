import { getProducts } from "@/actions/store";
import StoreClient from "./StoreClient";

export default async function StorePage() {
  const { data: products } = await getProducts({ published: true });
  return <StoreClient products={products ?? []} />;
}
