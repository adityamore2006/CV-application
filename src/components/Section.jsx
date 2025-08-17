

export default function Section({personal = { fullName: '', email: '', phoneNumber: '' }, 
                                education = {school: '', degree: '', graduationDate: ''},                             
                                experiance = { company: '', position: '', duration: '' }}){
    
    return(
        <>
            <section className = "cv-sections">
                <h2 className='fullName'>{personal.fullName || 'Full Name'}</h2>
                <h4 className='contact'>{personal.email ||'Email'}|{personal.phoneNumber || 'Phone Number'}</h4>
            </section>
            <h3>Education:</h3>
            <section className = "cv-sections">
                <div className='school'>{education.school || 'School'}</div>
                <div className='degree'>{education.degree ||'Degree'}</div>
                <div className='graduationDate'>{education.graduationDate ||'Graduation Date'}</div>
            </section>
            <h3>Experiance:</h3>
            <section className = "cv-sections">
                <div className='school'>{experiance.company || 'Company'}</div>
                <div className='degree'>{experiance.position ||'Position'}</div>
                <div className='graduationDate'>{experiance.duration ||'Duration'}</div>
            </section>
        </>
    )
}