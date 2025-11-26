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

export default function CustomerList() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    fetchCustomers().then((data) => setCustomers(data));
  }, []);

  const sortedCustomers = [...customers].sort((a, b) =>
    (a.firstName || "").localeCompare(b.firstName || "")
  );

  return (
    <>
      <div className="flex flex-col items-center justify-center p-4">
        <h1 className="font-bold">Customer List</h1>

        <div className="border border-black p-3 rounded-md w-96 h-96 mt-4 overflow-auto flex flex-col items-start">
          {sortedCustomers.map((c) => (
            <div key={c.id} className="w-full">{c.firstName}</div>
          ))}
        </div>
      </div>
    </>
  );
}
