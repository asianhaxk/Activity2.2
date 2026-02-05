import { useState } from 'react'
import Summary from './Summary.jsx'


export default function Personaldetails() {
  const [Fullname, setFullname] = useState("")
  const [Birthdate, setBirthdate] = useState("")
  const [Age, setAge] = useState("")

  const clear = () => {
    setFullname("");
    setBirthdate("");
    setAge("");
  }

  return (
    <>
    <div>
      <h1>Personal Details</h1>
<label>Full Name:</label>
<input type="text" placeholder="Enter your full name" value={Fullname} onChange={(e) => setFullname(e.target.value)}/>

<label>Birthdate:</label>
<input type="Date" value={Birthdate} onChange={(e) => setBirthdate(e.target.value)}/>

<label>Age</label>
<input type="Number" placeholder="Enter your age" value={Age} onChange={(e) => setAge(Number(e.target.value))}/>

<button onClick={clear}>Reset</button>
<Summary Fullname={Fullname} Birthdate={Birthdate} Age={Age}/>

    </div>
      

    </>
  )
}

 