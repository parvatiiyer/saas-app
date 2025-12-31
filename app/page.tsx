import React from 'react'
import { Button } from '@/components/ui/button'
import CompanionCard from '@/components/CompanionCard'
import CompanionsList from '@/components/CompanionsList'
import CTA from '@/components/CTA'
import { recentSessions } from '@/constants'

const Page = () => {
  return (
    <main className='p-8'>
      <h1 className='text-2xl underline'>Popular companions</h1>
      <section className='home-section'>
        <CompanionCard 
          id='123'
          name='Neura the brainy explorer'
          topic='Neural network of the brain'
          subject='Neuroscience'
          duration={45}
          color='#ffda6e'
        />
        <CompanionCard 
          id='456'
          name='Countsy the number wizard'
          topic='Derivatives and integrals'
          subject='Mathematics'
          duration={30}
          color='#e5d4ff'
        />
        <CompanionCard 
          id='789'
          name='Verba the language lover'
          topic='Shakespearean literature'
          subject='Literature'
          duration={30}
          color='#BDD7FFF'
        />
      </section>

      <section className='home-section'>
        <CompanionsList 
          title='Your Recent Sessions'
          companions={recentSessions}
          classNames='w-2/3 max-lg:w-full'
        />
        <CTA />
      </section>
    </main>
  )
}

export default Page