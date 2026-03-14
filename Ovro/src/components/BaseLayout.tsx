import React, {Suspense, useEffect} from 'react'
import Loader from './Loader'
import {ChildrenType} from '@/types/other'
import Aos from 'aos'
import ThemeToggle from './ThemeToggle'


const BaseLayout = ({children}: ChildrenType) => {

    useEffect(() => {
        Aos.init()
        return () => {
            Aos.refresh()
        }
    }, [])

    return (
        <Suspense fallback={<Loader/>}>
            <video className="body-overlay" muted autoPlay loop style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                zIndex: -1,
                opacity: 0.15,
                pointerEvents: 'none'
            }}>
                <source src="/video4.mp4" type="video/mp4" />
            </video>
            
            <div style={{
                position: 'fixed',
                top: '25px',
                right: '110px',
                zIndex: 9999,
                pointerEvents: 'auto'
            }}>
                <ThemeToggle />
            </div>

            {children}
        </Suspense>
    )
}


export default BaseLayout
