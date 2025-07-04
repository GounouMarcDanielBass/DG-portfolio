import {navigate} from "gatsby";
import React, {useEffect} from "react";
import Loader from "@/components/Loader";

const Page = () => {

    useEffect(() => {
        navigate("/preview/")
    }, [])

    return <Loader/>
}

export default Page