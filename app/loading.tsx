import { Container } from "@/components/shared/container";

export default function Loading() {
  return <Container><p role="status" className="py-12 text-muted-foreground">Loading page…</p></Container>;
}
