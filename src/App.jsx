import React from "react"
import CustomerForm from "./components/CustomerForm"
import Statistics from "./components/Statistics"
import CustomerList from "./components/CustomerList"
import CustomerTable from "./components/CustomerTable"
import CustomerMap from "./components/CustomerMap"

function App() {

  return (
    <>
      <div className="min-h-screen flex items-center justify-around bg-gray-100">
        <CustomerForm/>
        <Statistics/>
        <CustomerList/>
      </div>
      <CustomerTable/> 
      <CustomerMap />
    </>
  )
}

export default App
