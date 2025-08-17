export default function ExperianceForm({experiance, setExperiance}){
    const changeCompany = (e) => {
    setExperiance({ ...experiance, company: e.target.value })
  }

  const changePosition = (e) => {
    setExperiance({ ...experiance, position: e.target.value })
  }

  const changeDuration = (e) => {
    setExperiance({ ...experiance, duration: e.target.value })
  }

  return (
    <section className="section">
      <h2>Experiance Details</h2>

      <label>
        <h3>Company:</h3>
        <input
          type="text"
          name="company"
          placeholder="Company..."
          value={experiance.company}
          onChange={changeCompany}
        />
      </label>

      <label>
        <h3>Position:</h3>
        <input
          type="text"
          name="position"
          placeholder="Position..."
          value={experiance.position}
          onChange={changePosition}
        />
      </label>

      <label>
        <h3>Duration:</h3>
        <input
          type="text"
          name="duration"
          placeholder="Duration..."
          value={experiance.duration}
          onChange={changeDuration}
        />
      </label>
    </section>
  )
}