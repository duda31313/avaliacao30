import { useEffect, useState } from "react";
import "./CrudProfessores.css";

const API = "http://localhost:4000/api/professores";

export default function CrudProfessores() {
  const [lista, setLista] = useState([]);
  const [form, setForm] = useState({
    id: null,
    nome: "",
    email: "",
    disciplina: "",
    titulacao: "",
    telefone: "",
    carga_horaria_semanal:"",
  });

  const emEdicao = form.id !== null;

  // Carregar lista inicial da API
  useEffect(() => {
    async function carregarProfessor() {
      const res = await fetch(API);
      const dados = await res.json();
      setLista(dados || []);
    }
    carregarProfessor();
  }, [lista]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function limparForm() {
    setForm({ id: null, nome: "",  email: "",disciplina: "", titulacao: "", telefone: "", carga_horaria_semanal: "",});
  }

    async function criarProfessor() {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: form.nome,
          telefone: Number(form.telefone),
          email: form.email,
          disciplina:form.disciplina,
           titulacao: form.titulacao,
           carga_horaria_semanal: form.carga_horaria_semanal,        
        }),
      });
      const novo = await res.json();
      console.log(novo)
      setLista((antiga) => [novo, ...antiga]);
      limparForm();
    }
  async function atualizarProfessor() {
    const res = await fetch(`${API}/${form.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: form.nome,
        telefone: Number(form.telefone),
        email: form.email,
        disciplina:form.disciplina,
         titulacao: form.titulacao,
         carga_horaria_semanal: form.carga_horaria_semanal,       
      }),
    });
    const atualizado = await res.json();

    setLista((itens) =>
      itens.map((a) => (a.id === atualizado.id ? atualizado : a))
    );
    limparForm();
  }

  async function removerAluno(id) {
    const confirmar = window.confirm("Tem certeza que deseja remover este professor?");
    if (!confirmar) return;

    await fetch(`${API}/${id}`, { method: "DELETE" });
    setLista((itens) => itens.filter((a) => a.id !== id));
  }

  function iniciarEdicao(Professores) {
    setForm(Professores);
  }
  
  function onSubmit(e) {
    e.preventDefault();
    if (emEdicao) atualizarProfessor();
    else criarProfessor();
  }

  return (
    <div className="card crud">
      <h2 className="crud__title">Gestão de Profesores</h2>
      <p className="crud__subtitle">CRUD simples de Professores consumindo API.</p>

      {/* FORMULÁRIO */}
      <form onSubmit={onSubmit} className="crud__form">
        <div className="form-row">
          <div className="form-field">
            <label className="label">Nome</label>
            <input
              className="input"
              type="text"
              name="nome"
              value={form.nome}
              onChange={handleChange}
              placeholder="Ex.: Maria Oliveira"
            />
          </div>

          <div className="form-field">
            <label className="label">email</label>
            <input
              className="input"
              type="text"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder=""
            />
          </div>

          <div className="form-field">
            <label className="label">disciplina</label>
            <input
              className="input"
              type="text"
              name="disciplina"
              value={form.disciplina}
              onChange={handleChange}
              placeholder=""
            />
          </div>

          <div className="form-field">
            <label className="label">titulacao</label>
            <input
              className="input"
              type="text"
              name="titulacao"
              value={form.titulacao}
              onChange={handleChange}
              placeholder="Ex.: Graduado,especialista,mestre,Doutor"
            />
          </div>

          <div className="form-field">
            <label className="label">telefone</label>
            <input
              className="input"
              type="text"
              name="telefone"
              value={form.telefone}
              onChange={handleChange}
              placeholder="Ex.: 24 "
            />
          </div>
          <div className="form-field">
            <label className="label">Carga horária</label>
            <input
              className="input"
              type="number"
              name="carga_horaria_semanal"
              value={form.carga_horaria_semanal}
              onChange={handleChange}
              placeholder=""
            />
          </div>

        </div>
        <div className="actions">
          <button type="submit" className="btn btn-primary">
            {emEdicao ? "Atualizar" : "Adicionar"}
          </button>
          <button type="button" onClick={limparForm} className="btn btn-ghost">
            Limpar
          </button>
        </div>
      </form>

      {/* LISTA */}
      <table className="table">
        <thead>
          <tr>
            <th className="th">Nome</th>
            <th className="th">Email</th>
            <th className="th">disciplina</th>
            <th className="th">titulacao</th>
            <th className="th" >telefone</th>
            <th className="th">carga horaria semanal</th>
          </tr>
        </thead>
        <tbody>
          {lista.length === 0 ? (
            <tr>
              <td className="td" colSpan={3}>— Nenhum professor cadastrado —</td>
            </tr>
          ) : (
            lista.map((a) => (
              <tr key={a.id}>
                <td className="td">{a.nome}</td>
                <td className="td">{a.email}</td> 
                <td className="td">{a.disciplina}</td>
                <td className="td">{a.titulacao}</td>
                <td className="td">{a.telefone}</td>
                <td className="td">{a.carga_horaria_semanal}</td>
                <td className="td">
                  <div className="row-actions">
                    <button className="btn btn-small" onClick={() => iniciarEdicao(a)}>Editar</button>
                    <button className="btn btn-small" onClick={() => removerAluno(a.id)}>Remover</button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
