import React from 'react'
import { SOCIAL_MEDIA_LINKS } from '../constants'
import { motion } from "framer-motion";

// eslint-disable-next-line react/prop-types -- ningún componente del proyecto usa PropTypes
const Footer = ({ logoSrc }) => {
  return (
    <footer className='mb-3 mt-20'>
        <div className='flex items-center justify-center'>
            <motion.img initial={{opacity: 0}} whileInView={{opacity:1}} transition={{duration: 0.5}} src={logoSrc} alt="logo" width={180} className='my-10'/>
        </div>

        <div className='flex items-center justify-center gap-8'>
            {
                SOCIAL_MEDIA_LINKS.map((link, i) => (
                    <motion.a initial={{opacity: 0}} whileInView={{opacity:1}} transition={{duration: 0.1, delay: 0.5*i}} href={link.href} key={i} target='_blank' rel='noopener noreferrer'>
                        {link.icon}
                    </motion.a>
                ))
            }
        </div>

        <p className='mt-8 text-center text-sm tracking-wide text-muted'>
            &copy;Javier Leonardo Argoty Roa. Reservados todos los derechos.
        </p>
    </footer>
  )
}

export default Footer