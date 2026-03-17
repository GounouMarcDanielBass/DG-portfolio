import React, {Suspense, useEffect} from 'react'
import Loader from './Loader'
import {ChildrenType} from '@/types/other'
import Aos from 'aos'



const BaseLayout = ({children}: ChildrenType) => {

    useEffect(() => {

        Aos.init()

        return () => {
            Aos.refresh()
        }
    }, [])

    return (
        <Suspense fallback={<Loader/>}>
            {children}
        </Suspense>
    )

}

export default BaseLayout
