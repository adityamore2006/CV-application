export default function GeneralForm({ personal, setPersonal }) {
  const changeName = (e) => {
    setPersonal({ ...personal, fullName: e.target.value })
  }

  const changeEmail = (e) => {
    setPersonal({ ...personal, email: e.target.value })
  }

  const changeNumber = (e) => {
    setPersonal({ ...personal, phoneNumber: e.target.value })
  }

  return (
    <section className="section">
      <h2>Personal Details</h2>

      <label>
        <h3>First Name:</h3>
        <input
          type="text"
          name="fullName"
          placeholder="Full Name..."
          value={personal.fullName}
          onChange={changeName}
        />
      </label>

      <label>
        <h3>Email:</h3>
        <input
          type="text"
          name="email"
          placeholder="Email..."
          value={personal.email}
          onChange={changeEmail}
        />
      </label>

      <label>
        <h3>Phone Number:</h3>
        <input
          type="text"
          name="phoneNumber"
          placeholder="Phone Number..."
          value={personal.phoneNumber}
          onChange={changeNumber}
        />
      </label>
    </section>
  )
}