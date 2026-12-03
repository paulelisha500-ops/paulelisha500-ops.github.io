import type { Metadata } from "next";
import Link from "next/link";
import { Award, Briefcase, Download, GraduationCap, Languages, Mail, MapPin } from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { Container, SectionHeading } from "@/components/section-heading";
import { Connect } from "@/components/sections/connect";
import { cv } from "@/data/cv";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { getCertificates } from "@/lib/certificates";
import { dockerPulls, live } from "@/lib/live";
import { formatMonth } from "@/lib/utils";

export const metadata: Metadata = {
  title: "CV",
  description: `Full curriculum vitae of ${profile.name} — ${profile.role}: education, experience, skills, projects, certifications and languages.`,
};

const button = "inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition-opacity hover:opacity-85";

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <BlurFade className="mt-14">
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      <div className="mt-4">{children}</div>
    </BlurFade>
  );
}

export default function CvPage() {
  const certificates = getCertificates();
  const metrics = [
    { label: "Public repositories", value: Object.keys(live.repos).length },
    { label: "Live Hugging Face Spaces", value: live.huggingface.spaces.length },
    { label: "Published models", value: live.huggingface.models.length },
    { label: "Docker image pulls", value: dockerPulls() },
    { label: "GitHub contributions this year", value: live.contributions.total },
    { label: "Merged pull requests", value: live.mergedPullRequests.length },
  ];

  return (
    <>
      <Container className="max-w-3xl pt-28">
        <BlurFade>
          <SectionHeading
            as="h1"
            title="Curriculum vitae"
            subtitle="The long version: education, experience, skills, every project, certifications and languages. Download it as a PDF, or read it here."
          />
        </BlurFade>

        <BlurFade className="mt-10 flex flex-wrap gap-3" delay={0.04}>
          {profile.cvUrl && (
            <a href={profile.cvUrl} download className={`${button} bg-fg text-bg`}>
              <Download className="size-4" strokeWidth={2} /> Download CV (PDF)
            </a>
          )}
          {profile.resumeUrl && (
            <a href={profile.resumeUrl} download className={`${button} border border-line bg-surface`}>
              <Download className="size-4" strokeWidth={2} /> Download résumé (1 page)
            </a>
          )}
        </BlurFade>

        <BlurFade className="card mt-10 p-7 sm:p-10" delay={0.06}>
          <p className="text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5" strokeWidth={1.8} /> {profile.location}
            </span>
            <span className="px-2">·</span>
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1.5 hover:text-fg">
              <Mail className="size-3.5" strokeWidth={1.8} /> {profile.email}
            </a>
          </p>
          <h2 className="mt-5 text-2xl font-semibold tracking-[-0.03em]">{profile.role}</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-pretty text-muted">{cv.statement}</p>
        </BlurFade>

        <Block title="Portfolio at a glance">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {metrics.map((m) => (
              <div key={m.label} className="card p-4">
                <p className="text-2xl font-semibold tracking-tight">{m.value}</p>
                <p className="mt-1 text-xs text-muted">{m.label}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block title="Education">
          {profile.education.map((e) => (
            <div key={e.school} className="card flex gap-4 p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-surface-strong">
                <GraduationCap className="size-5" strokeWidth={1.8} />
              </span>
              <div className="min-w-0">
                <p className="font-semibold tracking-tight">{e.school}</p>
                <p className="text-sm text-muted">{`${e.degree} · ${e.place} · ${e.period}`}</p>
                <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted marker:text-subtle">
                  {cv.educationNotes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </Block>

        <Block title="Experience">
          {profile.experience.map((job) => (
            <div key={job.company} className="card flex gap-4 p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-surface-strong">
                <Briefcase className="size-5" strokeWidth={1.8} />
              </span>
              <div className="min-w-0">
                <p className="font-semibold tracking-tight">{job.company}</p>
                <p className="text-sm text-muted">{`${job.role} · ${job.place} · ${job.period}`}</p>
                <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted marker:text-subtle">
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </Block>

        <Block title="Technical skills">
          <div className="card divide-y divide-line">
            {skillGroups.map((g) => (
              <div key={g.title} className="p-5">
                <p className="eyebrow">{g.title}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
            <div className="p-5">
              <p className="eyebrow">Methods &amp; techniques</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {cv.methods.map((m) => (
                  <span key={m} className="chip">
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Block>

        <Block title="Projects">
          <div className="card divide-y divide-line">
            {projects.map((p) => (
              <Link key={p.slug} href={`/projects/${p.slug}/`} className="block px-5 py-4 transition-colors hover:bg-surface">
                <p className="font-semibold tracking-tight">
                  {p.title} <span className="font-normal text-muted">— {p.hook}</span>
                </p>
                <p className="mt-1 text-xs text-muted">{`${p.category} · ${p.role} · ${p.year} · ${p.language}`}</p>
              </Link>
            ))}
          </div>
        </Block>

        <Block title="Licences & certifications">
          <div className="card divide-y divide-line">
            {certificates.map((c) => (
              <Link key={c.slug} href="/certificates/" className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-surface">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-surface-strong">
                  <Award className="size-4" strokeWidth={1.8} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold">{c.title}</span>
                  <span className="block text-sm text-muted">
                    {[c.issuer, c.date && formatMonth(c.date)].filter(Boolean).join(" · ") || "Certificate"}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </Block>

        <Block title="Languages">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {profile.languages.map((l) => (
              <div key={l.name} className="card flex items-center gap-3 p-4">
                <Languages className="size-4 text-muted" strokeWidth={1.8} />
                <div>
                  <p className="text-sm font-semibold">{l.name}</p>
                  <p className="text-xs text-muted">{l.level}</p>
                </div>
              </div>
            ))}
          </div>
        </Block>

        <Block title="Personal details">
          <div className="card divide-y divide-line">
            {cv.details.map((d) => (
              <div key={d.label} className="px-5 py-4">
                <p className="eyebrow">{d.label}</p>
                <p className="mt-1 text-sm text-muted">{d.value}</p>
              </div>
            ))}
          </div>
        </Block>

        {profile.cvUrl && (
          <Block title="The PDF">
            <div className="card overflow-hidden p-0">
              <iframe src={profile.cvUrl} title={`${profile.name} — curriculum vitae`} className="h-[70vh] w-full bg-white" />
            </div>
          </Block>
        )}
      </Container>

      <Connect />
    </>
  );
}
