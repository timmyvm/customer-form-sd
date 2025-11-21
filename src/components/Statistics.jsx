import React, { useEffect, useState } from "react";
import { db } from "../firebase/firebase";
import { collection, getDocs } from "firebase/firestore";

async function fetchCustomers() {
  const colRef = collection(db, "customers");
  const snap = await getDocs(colRef);

  const customers = snap.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  return customers;
}

export default function Statistics() {
  const [customers, setCustomers] = useState([]);
  const maleCount = customers.filter((c) => c.gender === "Male").length;
  const femaleCount = customers.filter((c) => c.gender === "Female").length;
  const indigenousCount = customers.filter(
    (c) => c.indigenous === "Yes"
  ).length;
  const nonIndigenousCount = customers.filter(
    (c) => c.indigenous === "No"
  ).length;
  const today = new Date();

const avgAge =
  customers.length > 0
    ? customers.reduce((sum, c) => {
        const dob = new Date(c.dob);
        let age = today.getFullYear() - dob.getFullYear();
        const m = today.getMonth() - dob.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;
        return sum + age;
      }, 0) / customers.length
    : 0;



  useEffect(() => {
    fetchCustomers().then((data) => setCustomers(data));
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <h1 className="font-bold">Statistics</h1>
      <div className="border border-black p-3 rounded-md w-96 h-96 mt-4 overflow-auto flex flex-col items-start">
        <div className="w-full flex flex-col">
          <span> Males - {maleCount} </span>
          <span> Females - {femaleCount} </span>
          <span> Indigenous - {indigenousCount} </span>
          <span> Non-Indigenous - {nonIndigenousCount} </span>
          <span> Average Age - {Math.round(avgAge)} </span>


        </div>
      </div>
    </div>
  );
}
