import React from 'react'
import { Bookmark } from 'lucide-react'

const Card = (props) => {
  return (
    <div className='card'>
          <div className='parent'>
      <div className='top'>
        <img src={props.companyLogo} alt="" />
        <button className='btn'>Save <Bookmark strokeWidth={1.5} size={14}/></button>
      </div>
      <div className='mid'>
        <h4>{props.company} <span>{props.post}</span></h4>
        <h3>{props.role}</h3>
        <div className='tag'>
          <h5>Part-Time</h5>
          <h5>{props.level}</h5>
        </div>
      </div>
      <div className='bottom'>
        <div className='line'></div>
        <div className='content'>
          <h4>{props.salary} <br /> <span>{props.location}</span></h4>
          <button>Apply now</button>
        </div>
      </div>
    </div>
    </div>
  )
}

export default Card