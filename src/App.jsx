import React from "react"
import CustomerForm from "./components/CustomerForm"
import Statistics from "./components/Statistics"
import CustomerList from "./components/CustomerList"
import CustomerTable from "./components/CustomerTable"

function App() {

  return (
    <>
      <div className="min-h-screen flex items-center justify-around bg-gray-100">
        <CustomerForm/>
        <Statistics/>
        <CustomerList/>
      </div>
      <CustomerTable/> 
    </>
  )
}

export default App
