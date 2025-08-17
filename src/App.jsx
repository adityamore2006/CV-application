import { useState } from 'react'
import './App.css'
import GeneralForm from './components/GeneralForm.jsx'
import EducationForm from './components/EducationForm.jsx'
import ExperianceForm from './components/ExperianceForm.jsx'
import Section from './components/Section.jsx'

export default function App() {
  const [personal, setPersonal] = useState({ fullName: '', email: '', phoneNumber: '' })
  const [education, setEducation] = useState({school: '', degree: '', graduationDate: ''})
  const [experiance, setExperiance] = useState({ company: '', position: '', duration: '' })
  return (
    <div className="app-container">
      <aside className="sidebar">
        <GeneralForm personal={personal} setPersonal={setPersonal} />
        <EducationForm education={education} setEducation={setEducation}/>
        <ExperianceForm experiance={experiance} setExperiance={setExperiance}/>
      </aside>

      <main className="preview">
        <Section personal={personal} education={education} experiance={experiance}/>
      </main>
    </div>
  )
}
