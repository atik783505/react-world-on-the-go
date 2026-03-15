
import { Suspense } from 'react'
import './App.css'
import Countries from './component/countries/countries'

const countrieData = fetch('https://openapi.programming-hero.com/api/all')
.then(res => res.json())

function App() {

  return (
    <>
      <section id="spacer">
          <Suspense fallback={<p>Countries are Comming....</p>}>
              <Countries countrieData={countrieData}></Countries>

          </Suspense>
      </section>
    </>
  )
}

export default App

