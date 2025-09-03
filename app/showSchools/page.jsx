"use client";

import { useEffect, useState } from "react";

function Card({ school }) {
  return (
    <div className="card">
      <img className="thumb" src={school.image || '/placeholder.png'} alt={school.name} />
      <div className="body">
        <h3>{school.name}</h3>
        <p>{school.address}</p>
        <p style={{marginTop:6, color:'#999'}}>{school.city}</p>
      </div>
    </div>
  );
}

export default function ShowSchools(){
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    (async ()=>{
      try {
        const res = await fetch('/api/schools', { cache: 'no-store' });
        const json = await res.json();
        setSchools(Array.isArray(json)?json:[]);
      } catch(e){
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  },[]);

  return (
    <div>
      <h2 className="page-title">Schools</h2>
      {loading ? <p>Loading...</p> : schools.length === 0 ? (
        <p>No schools yet. Add one on <a href="/addSchool">Add School</a>.</p>
      ) : (
        <div className="grid">
          {schools.map(s => <Card key={s.id} school={s} />)}
        </div>
      )}
    </div>
  );
}
