import'../css/global.css'
import'../css/resultado.css'
import TabelaImc from './TabelaImc.jsx'

//destruct
function Resultado({resultado}) {
    return(
        <div>
            <div className="resultado">
                <h2>
                    Seu IMC é de <span>{resultado}</span>
                </h2>
            </div>
            <table className='tabela'>
                <thead className='tableHeader'>
                    <tr>
                        <th>Classificação</th>
                        <td>IMC</td>
                    </tr>
                </thead>
                <tbody className='tabelaBody'>
                    <tr>{TabelaImc(resultado)}</tr>
                </tbody>
            </table>
        </div>
    )
}
export default Resultado