import { useEffect, useState } from "react";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  updateDoc,
} from "firebase/firestore";
import { db } from "./firebaseconect";
import "./app.css";

function App() {
  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [postId, setPostId] = useState("");
  const [posts, setPosts] = useState([]);
  const [salvando, setSalvando] = useState(false);
  const [feedback, setFeedback] = useState({ tipo: "", texto: "" });

  useEffect(() => {
    const postsRef = collection(db, "posts");

    const unsubscribe = onSnapshot(
      postsRef,
      (snapshot) => {
        const lista = snapshot.docs.map((postDoc) => ({
          id: postDoc.id,
          titulo: postDoc.data().titulo,
          autor: postDoc.data().autor,
        }));

        setPosts(lista);
      },
      (error) => {
        console.error("Erro ao carregar posts:", error);
        setFeedback({
          tipo: "erro",
          texto: "Não foi possível carregar os posts. Verifique as regras do Firestore.",
        });
      },
    );

    return unsubscribe;
  }, []);

  function limparFormulario() {
    setTitulo("");
    setAutor("");
    setPostId("");
  }

  async function salvarPost(event) {
    event.preventDefault();

    const tituloLimpo = titulo.trim();
    const autorLimpo = autor.trim();

    if (!tituloLimpo || !autorLimpo) {
      setFeedback({
        tipo: "erro",
        texto: "Preencha o título e o autor antes de salvar.",
      });
      return;
    }

    setSalvando(true);
    setFeedback({ tipo: "", texto: "" });

    try {
      if (postId) {
        await updateDoc(doc(db, "posts", postId), {
          titulo: tituloLimpo,
          autor: autorLimpo,
        });
        setFeedback({ tipo: "sucesso", texto: "Post atualizado com sucesso." });
      } else {
        await addDoc(collection(db, "posts"), {
          titulo: tituloLimpo,
          autor: autorLimpo,
        });
        setFeedback({ tipo: "sucesso", texto: "Post cadastrado com sucesso." });
      }

      limparFormulario();
    } catch (error) {
      console.error("Erro ao salvar post:", error);
      setFeedback({
        tipo: "erro",
        texto: "Não foi possível salvar. Verifique a conexão e as regras do Firestore.",
      });
    } finally {
      setSalvando(false);
    }
  }

  function prepararEdicao(post) {
    setPostId(post.id);
    setTitulo(post.titulo ?? "");
    setAutor(post.autor ?? "");
    setFeedback({ tipo: "", texto: "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function excluirPost(post) {
    const confirmou = window.confirm(
      `Deseja realmente excluir o post “${post.titulo}”?`,
    );

    if (!confirmou) return;

    try {
      await deleteDoc(doc(db, "posts", post.id));

      if (postId === post.id) limparFormulario();

      setFeedback({ tipo: "sucesso", texto: "Post excluído com sucesso." });
    } catch (error) {
      console.error("Erro ao excluir post:", error);
      setFeedback({
        tipo: "erro",
        texto: "Não foi possível excluir o post.",
      });
    }
  }

  return (
    <main className="pagina">
      <section className="painel" aria-labelledby="titulo-pagina">
        <header className="cabecalho">
          <span className="etiqueta">React + Firebase</span>
          <h1 id="titulo-pagina">Gerenciador de posts</h1>
          <p>Cadastre, edite e exclua posts armazenados no Firestore.</p>
        </header>

        <form className="formulario" onSubmit={salvarPost}>
          {postId && (
            <div className="modo-edicao">
              Editando o post <code>{postId}</code>
            </div>
          )}

          <label htmlFor="titulo">Título</label>
          <textarea
            id="titulo"
            placeholder="Digite o título do post"
            value={titulo}
            onChange={(event) => setTitulo(event.target.value)}
            rows="3"
          />

          <label htmlFor="autor">Autor</label>
          <input
            id="autor"
            type="text"
            placeholder="Nome do autor"
            value={autor}
            onChange={(event) => setAutor(event.target.value)}
          />

          <div className="acoes-formulario">
            <button className="botao primario" type="submit" disabled={salvando}>
              {salvando
                ? "Salvando..."
                : postId
                  ? "Salvar alterações"
                  : "Cadastrar post"}
            </button>

            {postId && (
              <button
                className="botao secundario"
                type="button"
                onClick={limparFormulario}
              >
                Cancelar edição
              </button>
            )}
          </div>
        </form>

        {feedback.texto && (
          <p className={`feedback ${feedback.tipo}`} role="status" aria-live="polite">
            {feedback.texto}
          </p>
        )}
      </section>

      <section className="lista" aria-labelledby="titulo-lista">
        <div className="lista-cabecalho">
          <h2 id="titulo-lista">Posts cadastrados</h2>
          <span>{posts.length}</span>
        </div>

        {posts.length === 0 ? (
          <p className="estado-vazio">Nenhum post cadastrado por enquanto.</p>
        ) : (
          <ul>
            {posts.map((post) => (
              <li key={post.id}>
                <div className="conteudo-post">
                  <h3>{post.titulo || "Sem título"}</h3>
                  <p>Por {post.autor || "Autor desconhecido"}</p>
                  <small>ID: {post.id}</small>
                </div>

                <div className="acoes-post">
                  <button
                    className="botao secundario"
                    type="button"
                    onClick={() => prepararEdicao(post)}
                  >
                    Editar
                  </button>
                  <button
                    className="botao perigo"
                    type="button"
                    onClick={() => excluirPost(post)}
                  >
                    Excluir
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default App;
