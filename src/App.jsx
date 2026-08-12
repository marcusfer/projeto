import { useState, useEffect } from "react";
import { db } from "./firebaseconect";
import { doc, setDoc, collection, addDoc, getDoc, getDocs, updateDoc, deleteDoc, onSnapshot } from "firebase/firestore";
import "./app.css";



function App() {

  const[titulo, setTitulo] = useState("");
  const[autor, setAutor] = useState("");

  const[postId, setPostId] = useState("");

  const[posts, setPosts] = useState([]);

  useEffect(()=>{
    async function loadPosts() {
      const unsub = onSnapshot(collection(db, "posts"), (snapshot)=>{
        let listapost = [];

        snapshot.forEach((doc)=>{
          listapost.push({
            id: doc.id,
            titulo: doc.data().titulo,
            autor: doc.data().autor,
          })
        })

        setPosts(listapost);
      })
    }
    loadPosts();
  }, [])

  async function handleAdd() {
    // await setDoc(doc(db, "posts", "12345"), {titulo: titulo, autor:autor,})
    // .then(()=>{
    //   console.log("Dados Registrados")
    // })
    // .catch((error)=>{
    //   console.log("Gerou Erro"+ error)
    // })
    await addDoc(collection(db, "posts"), {
      titulo: titulo, 
      autor:autor,})
    .then(()=>{
      alert("Dados Registrados");
      setAutor("");
      setTitulo("");
    })
    .catch((error)=>{
      alert("Gerou Erro"+ error);
    })
  }

  async function buscar() {
    // const postRef = doc(db, "posts", "nt9WHQv2qGi8Uc6EFX6d")

    // await getDoc(postRef)
    // .then((snapshot)=>{
    //   setAutor(snapshot.data().autor)
    //   setTitulo(snapshot.data().titulo)
    // })

    // .catch((error)=>{
    //   alert("Gerou Erro"+ error);
    // })

    const postsRef = collection(db, "posts")
    await getDocs(postsRef)
    .then((snapshot)=>{
      let lista = [];

      snapshot.forEach((doc) => {
        lista.push({
          id: doc.id,
          titulo: doc.data().titulo,
          autor: doc.data().autor,
        })

        setPosts(lista);
        
      })
    })

    .catch((error)=>{
      alert("Gerou Erro"+ error);
    })

  }

  async function editarPost() {
      const docRef = doc(db, "posts", postId);
      await updateDoc(docRef, {
        titulo: titulo,
        autor: autor,
      })
      .then(()=>{
        alert("Post Atualizado com Sucesso");
        setAutor("");
        setTitulo("");
        setPostId("");
      })
      .catch((error)=>{
        alert("Gerou Erro"+ error);
      })
    }

  async function excluirPost(id) {
    const docRef = doc(db, "posts", id);
    await deleteDoc(docRef)
    .then(()=>{
      alert("Post Excluido com Sucesso");
      
    })
    .catch((error)=>{
      alert("Gerou Erro"+ error);
    })
  }
  
  
    return (
    <div>
      <h1>React + Firebase</h1>
    <div className = "container">

      <label>ID do Post: </label>
      <input
        type = "text"
        placeholder = "ID do post"
        value={postId}
        onChange={(e)=> setPostId(e.target.value)}
      /><br/>

      <label>Titulo: </label>
      <textarea
        type = "text"
        placeholder = "Digite o titulo"
        value={titulo}
        onChange={(e)=> setTitulo(e.target.value)}
      /><br/>

      <label>Autor: </label>
      <input
        type = "text"
        placeholder = "Autor do post"
        value={autor}
        onChange={(e)=> setAutor(e.target.value)}
      /><br/>

      <button onClick = {handleAdd}>Cadastrar</button><br/>
      <button onClick = {buscar}>Buscar</button><br/>
      <button onClick = {editarPost}>Atualizar Post</button><br/>

      <ul>
        {posts.map( (post)=>{
          return(
            <li key={post.id}>
              <strong>ID: {post.id}</strong><br/>
              <span>Titulo: {post.titulo}</span><br/>
              <span>Autor: {post.autor}</span><br/>
              <button onClick = {()=> excluirPost(post.id)}>Excluir</button><br/><br/>
            </li>
          )
        })}
      </ul>


    </div>  
    </div>
  );
}

export default App
