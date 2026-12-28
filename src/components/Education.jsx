import React, { useEffect, useState } from 'react'
import { EDUCATION } from '../constants'
import { motion } from "framer-motion";
import { FiAward, FiX } from "react-icons/fi";

const Education = () => {
  const [certificate, setCertificate] = useState(null)

  useEffect(() => {
    if (!certificate) return
    const closeOnEsc = (e) => e.key === 'Escape' && setCertificate(null)
    window.addEventListener('keydown', closeOnEsc)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', closeOnEsc)
      document.body.style.overflow = ''
    }
  }, [certificate])

  return (
    <section className='py-8' id='education'>
      <motion.h2 initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className='mb-4 text-center font-display section-title text-3xl font-bold'>Educación</motion.h2>

      <div className='space-y-8 p-10'>
        {
          EDUCATION.map(((ed, i) => (
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1, delay: 0.3 * i }} key={i} className='rounded-xl border border-line bg-surface p-4  hover:shadow-lg hover:shadow-accent-strong'>
              <h3 className='text-2xl font-semibold'>{ed.degree}</h3>

              <p className='text-xl'>{ed.institution}</p>
              <p className='text-sm text-muted'>{ed.duration}</p>

              <p className='mt-2 text-base'>{ed.description}</p>

              {ed.certificate && (
                <button
                  onClick={() => setCertificate(ed.certificate)}
                  className='mt-4 inline-flex items-center gap-2 rounded-md bg-tag-strong px-3 py-1.5 text-sm font-semibold text-tag-ink transition-colors duration-300 hover:bg-tag-hover hover:text-tag-ink-hover'
                >
                  <FiAward aria-hidden="true" />
                  Ver certificado
                </button>
              )}
            </motion.div>
          )))
        }
      </div>

      {certificate && (
        <div
          className='fixed inset-0 z-[100] flex flex-col items-center bg-black/80 p-3'
          onClick={() => setCertificate(null)}
          role='dialog'
          aria-modal='true'
          aria-label='Certificado del tecnólogo'
        >
          <div className='flex min-h-0 w-full max-w-5xl flex-1 flex-col items-end gap-2'>
            <iframe src={certificate} title='Certificado del tecnólogo' className='min-h-0 w-full flex-1 rounded-xl bg-white' />
            <button
              onClick={() => setCertificate(null)}
              aria-label='Cerrar'
              title='Cerrar'
              className='inline-flex items-center gap-1.5 rounded-md bg-stone-200 px-3 py-1 text-sm font-bold text-stone-900 transition-colors duration-300 hover:bg-stone-300'
            >
              <FiX aria-hidden='true' />
              Cerrar
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

export default Education
