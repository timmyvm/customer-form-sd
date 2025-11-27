import { useState, useEffect } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase/firebase";
import searchIcon from "../assets/search-svgrepo-com.svg";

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
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchCustomers().then((data) => setCustomers(data));
  }, []);

  const deleteCustomer = async (id) => {
    const docRef = doc(db, "customers", id);
    try {
      await deleteDoc(docRef);
      setCustomers(customers.filter((c) => c.id !== id));
    } catch (err) {
      console.error("Error deleting document:", err);
      alert("Error deleting document");
    }
  };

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
    <>
      <div className="mx-auto max-w-7xl p-4 pb-16">
        <h1 className="font-bold">Customer Table</h1>
        <div className="flex items-center max-w-md bg-white border border-gray-300 rounded-lg mb-4">
          <img src={searchIcon} alt="Search Icon" className="w-6 h-6 ml-3" />
          <input
            type="text"
            id="search"
            className="flex-1 p-2 px-4 outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search a surname..."
          />
        </div>

        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thTdStyle}>ID</th>
              <th style={thTdStyle}>First Name</th>
              <th style={thTdStyle}>Surname</th>
              <th style={thTdStyle}>DOB</th>
              <th style={thTdStyle}>Gender</th>
              <th style={thTdStyle}>Indigenous</th>
              <th style={thTdStyle}>Postcode</th>
              <th style={thTdStyle}>Delete</th>
            </tr>
          </thead>

          <tbody>
            {customers.length > 0 ? (
              customers
                .filter((c) =>
                  c.surname.toLowerCase().includes(search.toLowerCase())
                )
                .map((c) => (
                  <tr key={c.id}>
                    <td style={thTdStyle}>{c.id}</td>
                    <td style={thTdStyle}>{c.firstName}</td>
                    <td style={thTdStyle}>{c.surname}</td>
                    <td style={thTdStyle}>{c.dob}</td>
                    <td style={thTdStyle}>{c.gender}</td>
                    <td style={thTdStyle}>{c.indigenous}</td>
                    <td style={thTdStyle}>{c.postCode}</td>
                    <td style={thTdStyle}>
                      <button
                        onClick={() => deleteCustomer(c.id)}
                        className="border px-2 rounded-xs cursor-pointer"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
            ) : (
              <tr>
                <td style={thTdStyle} colSpan={8}>
                  Loading...
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
