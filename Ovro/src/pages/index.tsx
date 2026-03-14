import {navigate} from "gatsby";
import React, {useEffect} from "react";
import Loader from "@/components/Loader";

const Page = () => {

    useEffect(() => {
        navigate("/demo-5/")
    }, [])

    return <Loader/>
}

export default Page