import { Link } from 'react-router-dom'
import { TOPICS } from '../data/topics'
import { TopicIcon } from '../components/TopicIcon'
import { PageHeader, usePageTitle } from '../components/ui'

export default function Decode() {
  usePageTitle('Decode Your Money')
  return (
    <>
      <PageHeader eyebrow="Decode your money" title="Eight topics every student runs into">
        Short, honest explanations with real student examples, the mistakes to avoid, and links to official sources.
      </PageHeader>
      <section className="container-dd">
        <ul className="grid gap-5 md:grid-cols-2">
          {TOPICS.map(t => (
            <li key={t.slug}>
              <Link to={`/decode/${t.slug}`} className="card group flex h-full gap-5 p-6 transition hover:-translate-y-1 hover:ring-forest sm:p-8">
                <TopicIcon slug={t.slug} className="h-16 w-16 shrink-0 transition group-hover:scale-110" />
                <div>
                  <span className="chip">{t.category}</span>
                  <h2 className="mt-3 text-2xl">{t.title}</h2>
                  <p className="mt-2 text-taupe">{t.short}</p>
                  <span className="mt-4 inline-block font-bold text-forest">Read the guide →</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
