import React from 'react'

const Cards = (props) => {
  return (
    <a href={props.elem.url} target='_blank' rel='noreferrer' key={props.idx}>
        <div key={props.elem.id} className='h-40 w-44 overflow-hidden rounded-xl'>
            <img src={props.elem.download_url} alt={props.elem.author} className='h-full w-full object-cover rounded-md' />
        </div>
    </a>
  )
}

export default Cards