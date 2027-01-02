import { useState, type ReactNode } from 'react'
import { clearDevice } from '../lib/storage'
import { SITE } from '../config'
import { ConfirmButton, PageHeader, usePageTitle } from '../components/ui'

function S({ h, children, className = '' }: { h: string; children: ReactNode; className?: string }) {
  return <section className={`card p-6 sm:p-8 ${className}`}><h2 className="text-3xl">{h}</h2><div className="mt-3 space-y-3 text-[17px]">{children}</div></section>
}

export default function Privacy() {
  usePageTitle('Privacy notice')
  const [deleted, setDeleted] = useState(false)
  return (
    <>
      <PageHeader eyebrow="Privacy notice" title="Your privacy, decoded">
        Short version: we don’t want your personal details, and we don’t ask for them.
      </PageHeader>
      <div className="container-dd grid gap-4 sm:gap-5 lg:grid-cols-2">
        <S h="What we never collect">
          <p>No names, email addresses, phone numbers, IC numbers, bank account details, card numbers, passwords or OTPs. There is no sign-up and no login.</p>
          <p>Please don’t type personal details into the feedback box.</p>
        </S>
        <S h="What we do collect (anonymously)">
          <ul className="list-disc space-y-1 pl-6">
            <li>Basic usage events: pages and topics viewed, quiz started or completed (with the score), calculator or tool used, scenario choices, poll votes and Instagram link clicks.</li>
            <li>Your answers to the optional feedback form: yes/no answers, rating, suggested topic and an optional comment.</li>
            <li>A random ID stored in your browser, so we can count unique visitors without knowing who you are.</li>
            <li>Whether you arrived from Instagram, so we can measure the campaign.</li>
          </ul>
          <p>We use this only to measure and improve the {SITE.name} campaign, including reporting overall engagement.</p>
        </S>
        <S h="Where it’s stored">
          <p>Anonymous events and feedback are stored in a Supabase database. The database only allows new anonymous records to be added. Nobody visiting the site can read any submissions or totals. Only the campaign team can view anonymous totals, privately, in the database.</p>
          <p>If Google Analytics 4 is enabled, Google receives anonymous usage data under its own policies. IP anonymisation is requested.</p>
        </S>
        <S h="On your device" className="lg:col-start-2 lg:row-span-5 lg:row-start-1">
          <p>Some pages remember what you enter and some don’t. All calculations happen in your browser.</p>
          <p><strong>Money Tools and Money Reality Check (not saved):</strong> the numbers you type are calculated on your device and kept only while the page is open. They are not saved, not sent to us and not sent to analytics.</p>
          <p><strong>My Money Dashboard, Money Forecast, Goal Getter and Challenges (saved in this browser):</strong> your income, expenses, logged purchases, expected income and payments, savings, goals, challenge spending log and badges are kept in your browser’s local storage so they’re there when you come back. They are never sent to us or to analytics. They aren’t encrypted, so anyone who can use this browser could see them. We can’t recover them if you clear your browser or change device.</p>
          <p><strong>Money Mirror (not saved):</strong> your answers are scored in your browser and disappear when you leave or refresh the page. Your answers and your result are never sent to us. The share card is made on your device, shows only your personality, and goes nowhere unless you download or share it yourself.</p>
          <p><strong>Scam Shield (not saved):</strong> messages, links, screenshots and checkup answers are checked inside your browser and disappear when you clear them, refresh or leave. They are never sent to us, to analytics or to any other company, and they never appear in the page address. We never open the links you check. For screenshots, your browser first downloads a free text reader (Tesseract, about 6 MB) from this website, then reads the picture on your device. Links to official websites and Google’s Safe Browsing page only open if you tap them, and anything you type there follows their own privacy policies.</p>
          <p><strong>Money Multiverse (saved in this browser):</strong> the choices you made for our fictional student and the endings you found.</p>
          <p><strong>Guide progress (saved in this browser):</strong> which part of a guide you reached, the day you finished it and how many questions you got right. Just opening a guide saves nothing, and none of this is sent to us.</p>
          <p><strong>“What if?” in Money Forecast (not saved):</strong> changes you try there never touch your real numbers and disappear when you leave the page.</p>
          <p>For all of these, only an anonymous “tool used” event is recorded, with no names, amounts or goals.</p>
          <p><strong>Quiz and story progress</strong> (which answers you picked) is saved in your browser so you can continue later. It is never linked to your name. Quiz scores and story choices are also counted anonymously, as listed above.</p>
        </S>
        <S h="Delete what’s on this device">
          <p>This removes your dashboard, forecast, goals, challenges, badges, guide progress, Multiverse progress, quiz answers and story progress from this browser. It can’t be undone.</p>
          {deleted ? <p className="tile-green p-4 font-bold text-forest" role="status">Done. Nothing you entered is left in this browser.</p>
            : <ConfirmButton className="btn-secondary" confirm="Tap again to delete everything" onConfirm={() => { clearDevice(); setDeleted(true) }}>Delete my data from this browser</ConfirmButton>}
        </S>
        <S h="Questions">
          <p>This is a student campaign. For questions about this notice, contact the {SITE.name} team through our Instagram account.</p>
        </S>
      </div>
    </>
  )
}
