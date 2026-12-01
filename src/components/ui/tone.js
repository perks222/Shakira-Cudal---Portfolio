import { createContext, useContext } from 'react'

// Lets cards, tags and labels know if they sit inside a dark section.
export const ToneContext = createContext('paper')
export const useTone = () => useContext(ToneContext)
