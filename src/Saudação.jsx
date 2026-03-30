import React from "react";

function Saudacao(props) {
    return (
        <div style={{
            border: '1px solid #45cff0', flexWrap: 'wrap',
            borderRadius: '10px', padding: '20px', width: '200px',
             backgroundColor: '#f0f0f0', textAlign: 'center',
             boxShadow: '2px 2px 5px rgba(0, 0, 0, 0.1)',
        }}>
            <img
            src={props.fotos}
            alt={props.nome}
            style={{ 
                width: '80px',
                height: '80px',
                borderRadius: '50%'
                }}
            />
           <h2>Olá, {props.nome}!</h2>
           <p>Bem-vindo à nossa aula React</p>
           {/*<button onClick={() => alert(`Clicou no ${props.nome}`)}>
             Clique aqui
           </button>*/}
        </div>
    );
}

export default Saudacao;