import { useState } from 'react'

export default  function Summary({Fullname, Birthdate, Age}) {
  

  return (
    <>
<div>
<h1>Personal Details Summary</h1>
<p>You are {Fullname} and you were born on {Birthdate}, which makes you {Age} years old now. Long live and prosper human being.</p>

</div>
   
      

    </>
  )
}

