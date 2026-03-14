import 'aos/dist/aos.css'
import 'bootstrap/dist/css/bootstrap.css'
import '@/assets/scss/main.scss'
import React from 'react'
import { AuthProvider } from './src/lib/AuthContext'

export const wrapRootElement = ({ element }: any) => {
  return React.createElement(AuthProvider, null, element);
};

