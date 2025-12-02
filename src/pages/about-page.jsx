import React from 'react'
import Welcome from '../components/about/welcome'
import PageHeader from '../components/common/page-header'
import Spacer from '../components/common/spacer'
import Instructors from '../components/about/instructors'

const AboutPage = () => {
  return (
    <>
      <PageHeader title="About Us"/>         { /* Sayfa başlığını "About Us" olarak ayarlıyoruz. */ }
      <Spacer/>                              { /* Boşluk ekliyoruz. */ }
      <Welcome/>                             { /* Welcome bileşenini ekliyoruz. */ }
      <Spacer/>                              { /* Boşluk ekliyoruz. */ }
      <Instructors/>                         { /* Instructors bileşenini ekliyoruz. */ }
      <Spacer/>
    </>
  )
}

export default AboutPage