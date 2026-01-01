import React from 'react'
import { Button } from '@/components/ui/button'
import CompanionCard from '@/components/CompanionCard'
import CompanionsList from '@/components/CompanionsList'
import CTA from '@/components/CTA'
import { recentSessions } from '@/constants'
import { getAllCompanions, getRecentSessions } from '@/lib/actions/companion.actions'
import { getSubjectColor } from '@/lib/utils'
export const dynamic = "force-dynamic";

const Page = async() => {
  const comapnions = await getAllCompanions({limit: 3});
  const recentSessionsCompanions = await getRecentSessions({limit: 10});

  return (
    <main className='p-8'>
      <h1 className='text-2xl underline'>Popular companions</h1>
      <section className='home-section'>
        {comapnions.map(companion => (
          <CompanionCard 
            key={companion.id}
            {...companion}
            color={getSubjectColor(companion.subject)}
          />
        ))}
      </section>

      <section className='home-section'>
        <CompanionsList 
          title='Your Recent Sessions'
          companions={recentSessionsCompanions}
          classNames='w-2/3 max-lg:w-full'
        />
        <CTA />
      </section>
    </main>
  )
}

export default Page