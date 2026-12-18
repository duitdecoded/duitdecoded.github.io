import type { ReactNode } from 'react'
import { SITE } from '../config'
import { PageHeader, usePageTitle } from '../components/ui'

function S({ h, children }: { h: string; children: ReactNode }) {
  return <section className="card p-6 sm:p-8"><h2 className="text-2xl">{h}</h2><div className="mt-3 space-y-3 text-[17px]">{children}</div></section>
}

export default function Privacy() {
  usePageTitle('Privacy notice')
  return (
    <>
      <PageHeader eyebrow="Privacy notice" title="Your privacy, decoded">
        Short version: we don’t want your personal details, and we don’t ask for them.
      </PageHeader>
      <div className="container-dd max-w-4xl space-y-5">
        <S h="What we never collect">
          <p>No names, email addresses, phone numbers, IC numbers, bank account details, card numbers, passwords or OTPs. There is no sign-up and no login.</p>
          <p>Please don’t type personal details into the feedback box.</p>
        </S>
        <S h="What we do collect (anonymously)">
          <ul className="list-disc space-y-1 pl-6">
            <li>Basic usage events: pages and topics viewed, quiz started or completed (with the score), calculator used, scenario choices, poll votes and Instagram link clicks.</li>
            <li>Your answers to the optional feedback form: yes/no answers, rating, suggested topic and an optional comment.</li>
            <li>A random ID stored in your browser, so we can count unique visitors without knowing who you are.</li>
            <li>Whether you arrived from Instagram, so we can measure the campaign.</li>
          </ul>
          <p>We use this only to measure and improve the {SITE.name} campaign, including reporting overall engagement for a university project.</p>
        </S>
        <S h="Where it’s stored">
          <p>Anonymous events and feedback are stored in a Supabase database. The database only allows new anonymous records to be added. Visitors can’t read other people’s submissions, and the public dashboard only shows totals.</p>
          <p>If Google Analytics 4 is enabled, Google receives anonymous usage data under its own policies. IP anonymisation is requested.</p>
        </S>
        <S h="On your device">
          <p>Calculator inputs, quiz progress and scenario answers are saved in your browser’s local storage so you can come back later. They are not sent to us. Clear your browser’s site data to remove them.</p>
        </S>
        <S h="Questions">
          <p>This is a student campaign. For questions about this notice, contact the {SITE.name} team through our Instagram account.</p>
        </S>
      </div>
    </>
  )
}
