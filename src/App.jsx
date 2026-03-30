import Saudacao from "./Saudação";

function App() {
  return (
    <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: '20px',  
      alignItems: 'stretch',
    }}>
      <h1>Minha Turma de React</h1>
      <Saudacao nome="João" />
      <Saudacao nome="Maria" />
      <Saudacao nome="Pedro" />
    </div>
  )
}

export default App;

