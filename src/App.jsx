 import { useState, useEffect } from 'react';
 
 const HEADERS = {
   'X-Parse-Application-Id': import.meta.env.VITE_APP_ID,
   'X-Parse-REST-API-Key': import.meta.env.VITE_REST_KEY,
   'Content-Type': 'application/json'
 };
 const API_URL = 'https://parseapi.back4app.com/parse/classes/Tarefa';
 
 function App() {
   const [tarefas, setTarefas] = useState([]);
   const [titulo, setTitulo] = useState('');
 
   // GET: carrega as tarefas ao abrir a página
   useEffect(() => {
     fetch(API_URL, { headers: HEADERS })
       .then(r => r.json())
       .then(dados => setTarefas(dados.results));
   }, []);
 
   // POST: salva no Back4App e depois coloca na lista
   function adicionar() {
     const texto = titulo.trim();
     if (texto === '') return;
 
     fetch(API_URL, {
       method: 'POST',
       headers: HEADERS,
       body: JSON.stringify({ titulo: texto })
     })
       .then(r => r.json())
       .then(dados => {
         // o POST devolve só objectId e createdAt, então montamos a tarefa
         const nova = { objectId: dados.objectId, titulo: texto };
         setTarefas(anteriores => [...anteriores, nova]);
         setTitulo('');
       });
   }
 
   // DELETE: apaga no Back4App e depois tira da lista
   function excluir(id) {
     fetch(`${API_URL}/${id}`, { method: 'DELETE', headers: HEADERS })
       .then(r => {
         if (r.ok) {
           setTarefas(anteriores => anteriores.filter(t => t.objectId !== id));
         }
       });
   }
 
   return (
     <div style={{ maxWidth: 480, margin: '40px auto', fontFamily: 'sans-serif' }}>
       <h1>Minha lista de tarefas</h1>
 
       <input
         value={titulo}
         onChange={e => setTitulo(e.target.value)}
         placeholder="Nova tarefa"
       />
       <button onClick={adicionar}>Adicionar</button>
 
       <ul>
         {tarefas.map(tarefa => (
           <li key={tarefa.objectId}>
             {tarefa.titulo}{' '}
             <button onClick={() => excluir(tarefa.objectId)}>Excluir</button>
           </li>
         ))}
       </ul>
     </div>
   );
 }
 
 export default App;