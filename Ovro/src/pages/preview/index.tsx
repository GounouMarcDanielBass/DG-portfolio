import Main from './components/Main'
import React from 'react'
import BaseLayout from "@/components/BaseLayout";
const PreviewPage = () => {
  return (
    <BaseLayout>
      <div className="body1">
        <div className="preview-header-area">
          <div className="container">
            <Main/>
          </div>
        </div>
      </div>
    </BaseLayout>
  )
}

export default PreviewPage

export {Head} from "@/components/PageTitle"