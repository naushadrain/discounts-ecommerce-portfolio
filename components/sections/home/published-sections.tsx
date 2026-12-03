import { Tabs } from "@base-ui/react/tabs";
import Image from "next/image";
import { Container } from "@/components/shared/container";
import { routes } from "@/constants";
import { articles, publicCategories, readingMinutes } from "@/data/blog";
import { metrics, partners, projectCategories } from "@/data/home-publication";
import { projects } from "@/data/projects";
import { team } from "@/data/team";
import { technologies } from "@/data/technologies";
import { testimonials } from "@/data/testimonials";
import type { Project, PublicationImage } from "@/types/content";
import { HomeHeading, HomeLink } from "./home-ui";

const tabStyle = "min-h-11 cursor-pointer rounded-md px-3 text-sm font-semibold text-foreground hover:bg-muted data-active:bg-accent data-active:text-accent-foreground";

function EditorialImage({ image }: { image: PublicationImage }) {
  return <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(min-width: 1024px) 360px, (min-width: 640px) 48vw, 90vw" className="aspect-video w-full rounded-lg object-cover" />;
}

function ProjectGrid({ entries }: { entries: readonly Project[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {entries.map(({ slug, title, description, image, industry, category, technologySlugs }) => (
        <li key={slug} className="rounded-xl border bg-card p-4">
          {image && <EditorialImage image={image} />}
          {(industry || category) && <p className="mt-3 text-sm text-muted-foreground">{[industry, category].filter(Boolean).join(" · ")}</p>}
          <h3 className="mt-2 text-lg font-bold">{title}</h3>
          <p className="my-2 text-sm text-muted-foreground">{description}</p>
          {technologySlugs.length > 0 && (
            <ul aria-label="Technology stack" className="flex flex-wrap gap-2">
              {technologySlugs.map((technologySlug) => <li key={technologySlug} className="rounded border px-2 py-1 text-xs">{technologies.find(({ slug }) => slug === technologySlug)?.title ?? technologySlug}</li>)}
            </ul>
          )}
          <HomeLink href={`${routes.portfolio}/${slug}`} label={`Read the ${title} case study`}>Read Case Study</HomeLink>
        </li>
      ))}
    </ul>
  );
}

export function PortfolioSection() {
  if (!projects.length) return null;

  const groups = [
    { name: "All Projects", entries: projects },
    ...projectCategories.map((name) => ({ name, entries: projects.filter(({ category }) => category === name) })),
  ].filter(({ entries }) => entries.length);

  return (
    <section aria-labelledby="home-work" className="home-section">
      <Container wide>
        <HomeHeading id="home-work" label="Our Work" title="Turning Ideas into Digital Experiences">Explore how technology, design and development come together to solve business challenges.</HomeHeading>
        <Tabs.Root defaultValue="All Projects" className="mt-5">
          <Tabs.List aria-label="Project categories" className="mb-4 flex flex-wrap gap-2">
            {groups.map(({ name }) => <Tabs.Tab key={name} value={name} className={tabStyle}>{name}</Tabs.Tab>)}
          </Tabs.List>
          {groups.map(({ name, entries }) => <Tabs.Panel key={name} value={name}><ProjectGrid entries={entries} /></Tabs.Panel>)}
        </Tabs.Root>
        <HomeLink href={routes.portfolio}>Explore Our Portfolio</HomeLink>
      </Container>
    </section>
  );
}

export function AchievementsSection() {
  if (!metrics.length) return null;

  return (
    <section aria-labelledby="home-achievements" className="home-section">
      <Container wide>
        <HomeHeading id="home-achievements" label="Company Achievements" title="Discounts in Numbers" />
        <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-6">
          {metrics.map(({ label, value }) => <div key={label}><dt className="text-sm text-muted-foreground">{label}</dt><dd className="mt-1 text-3xl font-bold text-primary">{value}</dd></div>)}
        </dl>
      </Container>
    </section>
  );
}

export function PartnersSection() {
  if (!partners.length) return null;

  return (
    <section aria-labelledby="home-partners" className="home-section">
      <Container wide>
        <HomeHeading id="home-partners" label="Clients & Partners" title="Building Meaningful Technology Partnerships" />
        <ul className="mt-6 flex flex-wrap gap-4">
          {partners.map(({ name, logo }) => <li key={name} className="grid h-24 w-36 place-items-center rounded-lg border bg-card p-4"><Image src={logo.src} width={logo.width} height={logo.height} alt={name} sizes="112px" className="max-h-full w-auto object-contain" /></li>)}
        </ul>
      </Container>
    </section>
  );
}

export function TestimonialsSection() {
  if (!testimonials.length) return null;

  return (
    <section aria-labelledby="home-testimonials" className="home-section">
      <Container wide>
        <HomeHeading id="home-testimonials" label="Client Experiences" title="What Our Clients Say" />
        <Tabs.Root defaultValue={testimonials[0].id} className="mt-6">
          <Tabs.List aria-label="Client testimonials" className="mb-4 flex flex-wrap gap-2">
            {testimonials.map(({ id, author }) => <Tabs.Tab key={id} value={id} className={tabStyle}>{author}</Tabs.Tab>)}
          </Tabs.List>
          {testimonials.map(({ id, author, quote, role, company, photo, rating }) => (
            <Tabs.Panel key={id} value={id} className="rounded-xl border bg-card p-5">
              <figure>
                <blockquote className="text-lg text-foreground"><p>{quote}</p></blockquote>
                <figcaption className="mt-4 flex items-center gap-3 text-sm text-muted-foreground">
                  {photo && <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="40px" className="size-10 rounded-full object-cover" />}
                  <span>{[author, role, company].filter(Boolean).join(" · ")}{rating !== undefined && <span className="block">Rating {rating} out of 5</span>}</span>
                </figcaption>
              </figure>
            </Tabs.Panel>
          ))}
        </Tabs.Root>
      </Container>
    </section>
  );
}

export function TeamSection() {
  const featured = team.filter(m=>m.isFeatured);
  if (!featured.length) return null;

  return (
    <section aria-labelledby="home-team" className="home-section">
      <Container wide>
        <HomeHeading id="home-team" label="Our People" title="The People Behind the Technology" />
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map(({ slug, name, role, bio, photo, linkedIn }) => (
            <li key={slug} className="rounded-xl border bg-card p-4">
              {photo && <EditorialImage image={photo} />}
              <h3 className="mt-2 text-lg font-bold">{name}</h3>
              <p className="text-sm font-semibold text-primary">{role}</p>
              <p className="mt-2 text-sm text-muted-foreground">{bio}</p>
              {linkedIn && <a href={linkedIn} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-primary underline">LinkedIn profile</a>}
            </li>
          ))}
        </ul>
        <HomeLink href={routes.team}>View All Team Members</HomeLink>
      </Container>
    </section>
  );
}

export function InsightsSection() {
  const insights=articles.slice(0,3).map(a=>({title:a.title,category:publicCategories.find(c=>c.slug===a.categorySlug)?.title,excerpt:a.excerpt,image:a.coverImage,href:routes.blog+"/"+a.slug,publishedOn:a.publishedAt,readingMinutes:readingMinutes(a)}));
  if (!insights.length) return null;

  return (
    <section aria-labelledby="home-insights" className="home-section">
      <Container wide>
        <HomeHeading id="home-insights" label="Latest Insights" title="Ideas, Technology and Digital Innovation" />
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {insights.map(({ title, category, excerpt, image, href, publishedOn, readingMinutes }) => (
            <li key={href} className="rounded-xl border bg-card p-4">
              {image && <EditorialImage image={image} />}
              <p className="mt-3 text-sm text-muted-foreground">{category} · <time dateTime={publishedOn}>{publishedOn}</time> · {readingMinutes} min read</p>
              <h3 className="mt-2 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{excerpt}</p>
              <HomeLink href={href} label={`Read ${title}`}>Read Article</HomeLink>
            </li>
          ))}
        </ul>
        <HomeLink href={routes.blog}>View All Insights</HomeLink>
      </Container>
    </section>
  );
}
