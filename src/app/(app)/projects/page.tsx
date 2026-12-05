import { SectionSeparator } from "@/components/section-separator"
import { SITE_INFO } from "@/config/site"
import { PROJECTS } from "@/features/portfolio/data/projects"
import { ProjectsPageContent } from "@/features/projects/components/projects-page-content"
import { createPageMetadata } from "@/lib/seo"

const title = "Front-End & Mobile Development Projects"
const description =
  "A selection of projects I've built in front-end web and mobile development, focused on responsive interfaces and user-friendly digital experiences."
const keywords = [
  "Bima Prasetio projects",
  "Bima Prasetio portfolio projects",
  "front-end development projects",
  "web development projects",
  "mobile development projects",
  "responsive web applications",
  "user interface development",
]

function getProjectsJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_INFO.url}/projects#collection`,
    url: `${SITE_INFO.url}/projects`,
    name: title,
    description,
    inLanguage: "en-US",
    isPartOf: {
      "@id": `${SITE_INFO.url}/#website`,
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: PROJECTS.length,
      itemListElement: PROJECTS.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${SITE_INFO.url}/projects/${project.id}`,
        name: project.title,
        description: project.seoDescription ?? project.tagline,
      })),
    },
    author: {
      "@id": `${SITE_INFO.url}/#person`,
    },
  }
}

export const metadata = createPageMetadata({
  title,
  description,
  path: "/projects",
  keywords,
})

export default function ProjectsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getProjectsJsonLd()).replace(/</g, "\\u003c"),
        }}
      />
      <SectionSeparator />
      <div className="relative z-1 -mt-px border-x border-t border-line bg-background max-md:border-x-0">
        <ProjectsPageContent projects={PROJECTS} />

        {/* Butts straight against the last row's rule, with no gap - that rule
            becomes the band's top edge and closes the box, which is what the
            home page's sections do. A spacer here left the band floating. */}
        <SectionSeparator sides={false} />
      </div>
    </>
  )
}
