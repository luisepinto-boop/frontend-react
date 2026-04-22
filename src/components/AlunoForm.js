import { useState, useEffect } from "react";

function AlunoForm({ onSave, alunoEdit }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (alunoEdit) {
      setNome(alunoEdit.nome);
      setEmail(alunoEdit.email);
    }
  }, [alunoEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave({
      id: alunoEdit?.id,
      nome,
      email
    });

    setNome("");
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        required
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <button type="submit">Salvar</button>
    </form>
  );
}

export default AlunoForm;