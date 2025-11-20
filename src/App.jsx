import React, { useState } from 'react'
import "./App.css"
import Switch from "react-switch";


function App() {
  const [course, setCourse] = useState("")
  const [friend, setFriend] = useState("")
  const [checked, setChecked] = useState(false);
  const [student, setStudent] = useState("student")
  const [image1, setImage1] = useState(null)
  const [image2, setImage2] = useState(null)

  const [localAddress, setLocalAddress] = useState("")
  const [parmanetAddress, setParmanerAddress] = useState("")
  const [sameAddress, setSameAddress] = useState(false)

  const [showModal, setShowModal] = useState(false);

  const [isButtonDisabled, setIsButtonDisabled] = useState(true);


  function handleChange(nextChecked) {
    setChecked(nextChecked);
    setShowModal(true)
  };

  function handleImagebox1(e) {
    const file = e.target.files[0];
    if (file) {
      setImage1(URL.createObjectURL(file));
    }
  }

  function handleImagebox2(e) {
    const file = e.target.files[0];
    if (file) {
      setImage2(URL.createObjectURL(file));
    }
  }

  function handleSameAddress(e) {
    const checked = e.target.checked
    setSameAddress(checked)

    if (checked) {
      setParmanerAddress(localAddress)
    }
    else {
      setParmanerAddress("")
    }
  }


  function handleLocalAddress(e) {
    setLocalAddress(e.target.value)
    if (sameAddress) {
      setParmanerAddress(e.target.value)
    }
  }

  function handleAgree() {
    setChecked(true)
    setShowModal(false)
    setIsButtonDisabled(false)
  }

  function handleClose() {
    setChecked(false)
    setShowModal(false)
    setIsButtonDisabled(true)
  }


  return (


    <div className='container'>
      <div className='Personal-Details'>

        <header><h4>Personal Details</h4></header>
        <label>
          <span>Name</span>
          <input type="text" placeholder="Enter your full name" />
        </label>

        <label>
          <span>Email</span>
          <input type="email" placeholder="Enter your email address" />
        </label>

        <label>
          <span>Phone</span>
          <input type="phone" placeholder="Enter your phone number" />
        </label>

        <label>
          <span>Date of Birth</span>
          <input type="date" />
        </label>

        <label>
          <span>Gender</span>
          <div className="gender-group">
            <label><input type="radio" name="gender" /> Male</label>
            <label><input type="radio" name="gender" /> Female</label>
            <label><input type="radio" name="gender" /> Other</label>
          </div>
        </label>

        <label>
          <span>Aadhaar Card</span>
          <div className="file-row">
            <input type="file" onChange={handleImagebox1} />
            {image1 && (
              <div className="preview-box">
                <img src={image1} alt="Preview" />
              </div>
            )}
            <input type="file" onChange={handleImagebox2} />
            {image2 && (
              <div className="preview-box">
                <img src={image2} alt="Preview" />
              </div>
            )}
          </div>
        </label>

      </div>

      <div className='Parent-Guardian-Details'>

        <header><h4>Parent / Guardian Details
        </h4></header>
        <label>
          Parent / Guardian Name
          <input type="text" placeholder='Enter your parent / guardian name' />
        </label>

        <label>
          Parent / Guardian Phone
          <input type="text" placeholder='Enter your parent / guardian phone number' />
        </label>


      </div>
      <form>
        <div className='Residential-Details'>

          <header><h4>Residential Details</h4></header>
          <label>
            Local Address
            <textarea
              placeholder="Enter your local address (Where you stay in jaipur)"
              onChange={handleLocalAddress}
              value={localAddress}
            ></textarea>
          </label>
          <label>
            <label>
              <input type="checkbox"
                onChange={handleSameAddress}
                checked={sameAddress} />
              Permanent address is the same as local address</label>
          </label>

          <label>
            Permanent Address
            <textarea
              placeholder="Enter your permanent address (address of your hometown)"
              onChange={(e) => setParmanerAddress(e.target.value)}
              value={parmanetAddress}
            ></textarea>
          </label>

        </div>

        <div className='Educational-Details'>

          <header><h4>Educational Details</h4></header>
          <label>
            Are you a:
            <label >
              <input type="radio"
                onChange={(e) => setStudent(e.target.value)}
                name='study'
                value="student"
                checked={student === "student"} />
              student</label>

            <label>
              <input type="radio"
                onChange={(e) => setStudent(e.target.value)}
                name='study'
                value="work"
                checked={student === "work"} />
              Working Professional
            </label>
          </label>

          {student === "student" && (<div className='student'>
            <label>Last Attained Qualification
              <input type="text" placeholder='Enter your qualification' />
            </label>
            <label>Year
              <input type="text" placeholder='Enter your completion year' />
            </label>
            <label>College / University
              <input type="text" placeholder='College / University' />
            </label>
          </div>)}

          {student === "work" && (<div className='work'>
            <label>Designation
              <input type="text" placeholder='Enter your designation' />
            </label>
            <label>Company
              <input type="text" placeholder='Enter your company name' />
            </label>
          </div>)}

        </div>

        <div className='Course-Details'>

          <header><h4>Course Details</h4></header>
          <label>Course</label>
          <select
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          >
            <option value="">Select a course</option>
            <option value="Advanced Java">Advanced Java</option>
            <option value="Android">Android</option>
            <option value="Computer Basics">Computer Basics</option>
            <option value="Core Java">Core Java</option>
            <option value="Digital Marketing">Digital Marketing</option>
            <option value="Full Stack Development">Full Stack Development</option>
            <option value="Graphic Design">Graphic Design</option>
            <option value="Node js">Node js</option>
            <option value="Photoshop">Photoshop</option>
            <option value="PHP">PHP</option>
            <option value="Python">Python</option>
            <option value="React JS">React JS</option>
            <option value="Web Design">Web Design</option>
            <option value="Other Course">Other Course</option>
          </select>

          {course === "Other Course" && (
            <div className='course'>
              <label>Enter your course</label>
              <input
                type="text"
                placeholder="Enter the course name"
              />
            </div>
          )}


          <div className="about" value={friend} onChange={(e) => setFriend(e.target.value)}>
            <label>
              How did you come <br /> to know about us?
            </label>
            <label><input type="radio" name="about" value="Google" /> Google</label>
            <label><input type="radio" name="about" value="Linkedin" /> Linkedin</label>
            <label><input type="radio" name="about" value="Instagram" /> Instagram</label>
            <label><input type="radio" name="about" value="College TPO" /> College TPO</label>
            <label><input type="radio" name="about" value="Friend" /> Friend</label>
          </div>

          {friend === "Friend" && (
            <div className='friend'>
              <label>Friend's Name:</label>
              <input
                type="text"
                placeholder="Enter friend's name"
              />
            </div>
          )}


        </div >

        <label>
          <div className='switch' >
            <Switch
              onChange={handleChange}
              checked={checked}
              className="react-switch" />
            By clicking submit, you agree to our<a href="" onClick={handleChange}>Terms & Conditions</a>
          </div>
        </label>

        {showModal && (
          <div className="modal-overlay">
            <div className="modal-box">

              <div className="modal-header">
                <h2>Terms & Conditions</h2>
                <span className="close-btn" onClick={handleClose}>×</span>
              </div>

              <div className="modal-content">
                <h3>You agree to the following:</h3>

                <p>You have understood the course content.</p>
                <p>You have understood the course duration.</p>
                <p>You have cleared all your doubts regarding the course.</p>
                <p>Fees once paid is not refundable.</p>
                <p>In case of uninformed leave, I will not be eligible for backup.</p>
                <p>7 days or more leave without permission will result in termination.</p>
              </div>

              <div className="modal-actions">
                <button className="agree-btn" onClick={handleAgree}>I Agree</button>
                <button className="close-btn2" onClick={handleClose}>Close</button>
              </div>

            </div>
          </div>
        )}


        <div className='submit'
        >
          <button disabled={isButtonDisabled}>Register</button>
        </div>
      </form>
    </div>
  )
}

export default App
