import React from 'react'
import ContactHero from '../components/contact/ContactHero'
import ContactCards from '../components/contact/ContactCards'
import ContactFormSection from '../components/contact/ContactFormSection'
import ContactMapSection from '../components/contact/ContactMapSection'

function ContactPage() {
  return (
    <div>
      <ContactHero/>
      <ContactCards />
      <ContactFormSection />
      {/* <ContactMapSection/>   */}
    </div>
  )
}

export default ContactPage