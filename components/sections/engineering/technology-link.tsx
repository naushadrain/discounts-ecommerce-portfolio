import Link from "next/link";
import { technologyCatalog } from "@/data/technologies";
import { routes } from "@/constants";

export function TechnologyLink({name}: {name:string}) {
  const tool = technologyCatalog.find(t=>t.title.toLowerCase() === name.toLowerCase());
  return tool ? <Link className="underline underline-offset-4" href={routes.technologies+"#tool-"+tool.slug}>{name}</Link> : <>{name}</>;
}
