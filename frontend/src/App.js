import React, {useEffect, useState} from 'react';
import axios from 'axios';

const API = process.env.REACT_APP_API_URL || 'http://localhost:4000';

function App() {
  const [emails, setEmails] = useState([]);
  const [q, setQ] = useState('');
  const [account, setAccount] = useState('');
  useEffect(()=>{ fetchEmails(); }, []);
  async function fetchEmails() {
    const res = await axios.get(`${API}/emails`);
    setEmails(res.data);
  }
  async function triggerMock() {
    await axios.post(`${API}/mock/sync`);
    fetchEmails();
  }
  async function search() {
    const res = await axios.get(`${API}/search`, { params: { q } });
    setEmails(res.data);
  }
  async function markInterested(id) {
    await axios.post(`${API}/emails/${id}/mark-interested`);
    fetchEmails();
  }
  return (
    <div style={{padding:20,fontFamily:'Arial'}}>
      <h1>ReachInbox - Starter Demo</h1>
      <div style={{marginBottom:10}}>
        <button onClick={triggerMock}>Trigger Mock Sync (adds Interested email)</button>
      </div>
      <div style={{marginBottom:10}}>
        <input placeholder="Search" value={q} onChange={e=>setQ(e.target.value)} />
        <button onClick={search}>Search</button>
        <button onClick={fetchEmails} style={{marginLeft:8}}>Refresh</button>
      </div>
      <div>
        {emails.map(email=>(
          <div key={email.id} style={{border:'1px solid #ddd', padding:10, marginBottom:8}}>
            <div style={{fontWeight:'bold'}}>{email.subject} <span style={{fontSize:12, color:'#666'}}>({email.category})</span></div>
            <div style={{fontSize:12,color:'#333'}}>{email.from} • {new Date(email.date).toLocaleString()}</div>
            <div style={{marginTop:6}}>{email.snippet}</div>
            <div style={{marginTop:8}}>
              <button onClick={()=>markInterested(email.id)}>Mark Interested</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
