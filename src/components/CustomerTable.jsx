import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";

async function fetchCustomers() {
  const colRef = collection(db, "customers");
  const snap = await getDocs(colRef);

  const customers = snap.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  return customers;
}

export default function CustomerTable() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    fetchCustomers().then((data) => setCustomers(data));
  }, []);

  const tableStyle = {
    borderCollapse: "collapse",
    width: "80%",
    textAlign: "left",
  };

  const thTdStyle = {
    border: "1px solid black",
    padding: "8px",
  };

  return (
    <div className="mx-auto max-w-7xl p-4 pb-16">
      <h1 className="font-bold">Customer Table</h1>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thTdStyle}>First Name</th>
            <th style={thTdStyle}>Surname</th>
            <th style={thTdStyle}>DOB</th>
            <th style={thTdStyle}>Gender</th>
            <th style={thTdStyle}>Indigenous</th>
            <th style={thTdStyle}>Postcode</th>
          </tr>
        </thead>

        <tbody>
          {customers.length > 0 ? (
            customers.map((c) => (
              <tr key={c.id}>
                <td style={thTdStyle}>{c.firstName}</td>
                <td style={thTdStyle}>{c.surname}</td>
                <td style={thTdStyle}>{c.dob}</td>
                <td style={thTdStyle}>{c.gender}</td>
                <td style={thTdStyle}>{c.indigenous}</td>
                <td style={thTdStyle}>{c.postCode}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td style={thTdStyle} colSpan={6}>
                Loading...
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
