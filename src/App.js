import { useEffect, useState } from "react";
import api from "./api";
import AlunoForm from "./components/AlunoForm";
import AlunoList from "./components/AlunoList";
import "./style.css";

function App() {
  const [alunos, setAlunos] = useState([]);
  const [alunoEdit, setAlunoEdit] = useState(null);

  // LISTAR
  const fetchAlunos = async () => {
    const res = await api.get("/alunos");
    setAlunos(res.data);
  };

  useEffect(() => {
    fetchAlunos();
  }, []);

  // SALVAR
  const handleSave = async (aluno) => {
    if (aluno.id) {
      await api.put(`/alunos/${aluno.id}`, aluno);
    } else {
      await api.post("/alunos", aluno);
    }

    setAlunoEdit(null);
    fetchAlunos();
  };

  // EDITAR
  const handleEdit = (aluno) => {
    setAlunoEdit(aluno);
  };

  // DELETAR
  const handleDelete = async (id) => {
    if (window.confirm("Deseja excluir?")) {
      await api.delete(`/alunos/${id}`);
      fetchAlunos();
    }
  };

  return (
    <div className="container">
      <h1>CRUD de Alunos</h1>

      <AlunoForm onSave={handleSave} alunoEdit={alunoEdit} />

      <AlunoList
        alunos={alunos}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;