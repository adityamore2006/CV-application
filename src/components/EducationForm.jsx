export default function EducationForm({education, setEducation}){
    const changeSchool = (e) => {
        setEducation({...education, school: e.target.value})
    }
    const changeDegree = (e) => {
        setEducation({...education, degree: e.target.value})
    }
    const changeGraduationDate = (e) => {
        setEducation({...education, graduationDate: e.target.value})
    }
    
    return (
        <>
            <section className = 'section'>
                <h2 className="section">Education Details</h2>
                    <label>
                        <h3>School:</h3>
                            <input
                            type="text"
                            name="school"
                            placeholder="School..."
                            value = {education.school}
                            onChange = {changeSchool}
                            />
                    </label>
                    <label>
                        <h3>Degree:</h3>
                            <input
                            type="text"
                            name="degree"
                            placeholder="Degree..."
                            value = {education.degree}
                            onChange = {changeDegree}
                            />
                    </label>
                    <label>
                        <h3>Graduation Date:</h3>
                            <input
                            type="text"
                            name="graduationDate"
                            placeholder="Graduation Date..."
                            value = {education.graduationDate}
                            onChange = {changeGraduationDate}
                            />
                    </label>
            </section>
        </>
    )
}