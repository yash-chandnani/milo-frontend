import SpaceDetail from "@/components/space/SpaceDetail";
import { backendGet } from "@/lib/serverApi";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const space = /^[0-9a-f-]{36}$/i.test(id) ? await backendGet(`/spaces/${id}`) : null;
  return space
    ? { title: space.title, description: `${space.spaceType || space.kind} in ${space.area}, Ahmedabad. Talk to the owner directly on Milo.` }
    : { title: "Space" };
}

export default async function SpacePage({ params }) {
  const { id } = await params;
  return <SpaceDetail id={id} />;
}
