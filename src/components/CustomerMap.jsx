import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { db } from "../firebase/firebase";
import postcodeLatLng from "../australian_postcodes.json";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import searchIcon from "../assets/search-svgrepo-com.svg";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: "/leaflet/marker-icon-2x.png",
  iconUrl: "/leaflet/marker-icon.png",
  shadowUrl: "/leaflet/marker-shadow.png",
});

async function fetchCustomers() {
  const colRef = collection(db, "customers");
  const snap = await getDocs(colRef);

  const customers = snap.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  return customers;
}

export default function CustomerMap() {
  const [locations, setLocations] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadLocations() {
      const customers = await fetchCustomers();

      const results = customers.map((c) => {
        const match = postcodeLatLng.find(
          (p) => String(p.postcode) === String(c.postCode)
        );

        return {
          ...c,
          lat: match ? match.lat : null,
          lng: match ? match.long : null,
        };
      });

      setLocations(results);
    }

    loadLocations();
  }, []);

  return (
    <>
      <div className="mx-auto max-w-7xl p-4 pb-16">
        <h1 className="font-bold ">Customer Map</h1>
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
        <MapContainer
          center={[-37.8136, 144.9631]}
          zoom={10}
          minZoom={7}
          maxZoom={16}
          style={{
            height: "500px",
            width: "80%",
            display: "block",
          }}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          {locations
            .filter((c) =>
              c.surname.toLowerCase().includes(search.toLowerCase())
            )
            .map(
              (loc) =>
                loc.lat &&
                loc.lng && (
                  <Marker key={loc.id} position={[loc.lat, loc.lng]}>
                    <Popup>
                      {loc.firstName} {loc.surname} <br />
                      {loc.postCode}
                    </Popup>
                  </Marker>
                )
            )}
        </MapContainer>
      </div>
    </>
  );
}
