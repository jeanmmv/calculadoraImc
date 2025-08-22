import Header from './components/Header'
import { useState, useEffect } from 'react'
import "./css/style.css"
import Resultado from './components/Resultado'

function App() {

  const [peso, setPeso] = useState(0);
  const [altura, setAltura] = useState(0);
  const [resultado, setResultado] = useState(0);
  const [mostrarResultado, setMostrarResulado] = useState(false);

  //FUNÇÃO CALCULAR IMC
  const calcularImc=()=>{
    const imc = peso / (altura *altura)
    return setResultado(imc.toFixed(2))
  }
    //HOOK useEffection - efeito colateral no mostrarResultaado

    useEffect (()=>{
      resultado > 0 ? setMostrarResulado(true) : setMostrarResulado(false)
    },
  )



  return (
    <div className="container">
      <div className="box">
        <Header/>
        <form action="">
          <div>
            <label htmlFor="altura"><span>(Exemplo: 1.80)</span></label>
            <input type="number" id="altura" placeholder="Digite sua Altura" onBlur={({target})=>setAltura(parseFloat(target.value))}/>
          </div>

          <div>
            <label htmlFor="peso"><span>(Exemplo: 80kg)</span></label>
            <input type="number" id="peso" placeholder="Digite sua Peso" onBlur={({target})=>setPeso(parseFloat(target.value))}/>
          </div>
          <button onClick={calcularImc}>Calcular</button>
        </form>
      </div>

      {mostrarResultado &&(
        <Resultado resultado={resultado}/>
      )}

    </div>
  )
}

export default App