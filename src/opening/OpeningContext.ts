import { createContext } from 'react'

/**
 * False while the doors are still shut. Anything that animates on opening reads this.
 * The default is true, so a section used on its own shows its finished state.
 */
export const OpeningContext = createContext(true)
