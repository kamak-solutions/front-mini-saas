import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'https://mini-saas-api-1.onrender.com';

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [token, setToken] = useState('');
  const [projects, setProjects] = useState([]);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteSent, setInviteSent] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(`${API_URL}/api/auth/login`, { email, password });
      setToken(data.accessToken);
      loadProjects(data.accessToken);
    } catch (err) {
      alert('Erro no login');
    }
  };

  const loadProjects = async (tok) => {
    try {
      const { data } = await axios.get(`${API_URL}/api/projects`, {
        headers: { Authorization: `Bearer ${tok}` }
      });
      setProjects(data);
    } catch (err) {
      alert('Erro ao carregar projects');
    }
  };

  const deleteProject = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/projects/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      loadProjects(token);
    } catch (err) {
      alert('Erro ao deletar');
    }
  };
  const handleInvite = async (e) => {
  e.preventDefault();
    try {
      await axios.post(`${API_URL}/api/auth/invite`, { email: inviteEmail }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setInviteSent(true);
      setInviteEmail('');
    } catch (err) {
      alert('Erro ao convidar');
    }
  };

  return (
    <div className="container mt-5">
      {!token ? (
        <div className="card shadow-lg" style={{ maxWidth: 400, margin: 'auto' }}>
          <div className="card-body">
            <h4 className="card-title text-center">Login – Mini-SaaS</h4>
            <form onSubmit={handleLogin}>
              <div className="mb-3">
                <label>Email</label>
                <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="mb-3">
                <label>Senha</label>
                <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <button type="submit" className="btn btn-success btn-lg w-100">Entrar</button>
            </form>
          </div>
        </div>
      ) : (
        <div>
          <h2>Dashboard – Loja {projects[0]?.tenant_id}</h2>
          <button className="btn btn-outline-secondary mb-3" onClick={() => {
            setToken('');
            setEmail('');
            setPassword('');
          }}>Sair</button>
                <div className="mt-4">
        <h5>Convidar membro</h5>
        <form onSubmit={handleInvite} className="input-group mb-3">
          <input type="email" className="form-control" placeholder="Email do novo membro" value={inviteEmail} onChange={(e) => setInviteEmail(e.target.value)} required />
          <button type="submit" className="btn btn-outline-primary">Convidar</button>
        </form>
        {inviteSent && <p className="text-success">Convite enviado!</p>}
      </div>
          <div className="row">
            {projects.map((p) => (
              <div className="col-md-4 mb-3" key={p.id}>
                <div className="card shadow">
                  <div className="card-body">
                    <h5 className="card-title">{p.name}</h5>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => deleteProject(p.id)}>Deletar</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;