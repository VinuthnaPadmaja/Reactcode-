import React from 'react'
import Navbar from './Navbar'
import Doctorcard from './Doctorcard'
import Patients from './Patients'
import AddDocotr from './AddDocotr'
export default function App() {
  return (
    <div>
      <Navbar />
      {/* <AddDocotr/> */}
      {/* <Doctors logic/> */}
      <Patients/>

      {/* <Doctorcard
        name="ram"
        age="35"
        gender="male"
        specialization="heart" />
      <Doctorcard
        name="hi"
        age="55"
        gender="male"
        specialization="kidney" />
      <Doctorcard
        name="hello"
        age="45"
        gender="male"
        specialization="eye" /> */}
    </div>
  )
}