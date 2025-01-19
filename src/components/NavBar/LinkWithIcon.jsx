import React from 'react'
import './LinkWithIcon.css'
import { NavLink } from 'react-router-dom'

const LinkWithIcon = ({title, link, emoji, sidebar}) => {
  return (
    <>
     <NavLink to={link} className={sidebar ? 'align-center sidebar_link' : 'align-center'}>{title}</NavLink>
    </>
  )
}

export default LinkWithIcon
