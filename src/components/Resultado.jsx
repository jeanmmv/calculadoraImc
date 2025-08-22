import'../css/global.css'
import'../css/resultado.css'

const TabelaIMC=(resultado)=>{
    if(resultado < 18){
        return(
            <>
            <td>Abaixo do Peso</td>
            <td>Abaixo de 18</td>
            </>
        );
    } else if(resultado > 18 && resultado < 25){
        return(
            <>
            <td>Peso normal</td>
            <td>18 - 25.9</td>
            </>
        );
    } else if(resultado > 24 && resultado < 30){
        return(
            <>
            <td>Sobre peso</td>
            <td>25 - 29.9</td>
            </>
        );
    } else if(resultado > 29 && resultado < 35){
        return(
            <>
            <td>Obesidade Grau 1</td>
            <td>30-34.9</td>
            </>
        )
    } else {
        return(
            <>
            <td>Obesidade morbida</td>
            <td>Maior ou igual a 40</td>
            </>
        )
    }
}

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
                    <tr>{TabelaIMC(resultado)}</tr>
                </tbody>
            </table>
        </div>
    )
}
export default Resultado