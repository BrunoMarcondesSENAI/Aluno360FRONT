import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

import './Alunos.css'

function CadastroConquistas() {

    const navigate = useNavigate()
    const { id } = useParams()

    const [titulo, setTitulo] = useState('')
    const [descricao, setDescricao] = useState('')
    const [dataConquista, setDataConquista] = useState('')
    const [Categoria, setCategoria] = useState('')
    const [pontuacao, setPontuacao] = useState('')
    const [Nivel, setNivel] = useState('Ativo')

    useEffect(() => {
        if (id) {
            buscarConquistaPorId()
        }
    }, [id])

    async function buscarConquistaPorId() {
        const response = await axios.get(
            `http://localhost:8080/conquistas/${id}`
        )

        setTitulo(response.data.titulo)
        setDescricao(String(response.data.descricao))
        setDataConquista(response.data.dataConquista)
        setCategoria(response.data.Categoria)
        setPontuacao(response.data.pontuacao)
        setNivel(response.data.nivel)
    }

    async function salvarConquista() {

        const conquista = {
            titulo,
            descricao,
            dataConquista,
            Categoria,
            pontuacao,
            Nivel,
        }

        if (id) {
            await axios.put(
                `http://localhost:8080/conquista/${id}`,
                conquista
            )

            alert('Conquista atualizada com sucesso!')
        } else {
            await axios.post(
                'http://localhost:8080/conquistas',
                conquista
            )

            alert('Conquista cadastrada com sucesso!')
        }

        navigate('/conquistas/consulta')
    }

    return (
        <div className="conquistas-pagina">

            <div className="conquistas-container">

                <div className="conquistas-topo">

                    <div>
                        <h1>
                            {id ? 'Editar Conquista' : 'Cadastro de Conquista'}
                        </h1>

                        <p>
                            Preencha os dados do aluno abaixo
                        </p>
                    </div>

                    <button
                        className="conquistas-botao-voltar"
                        onClick={() => navigate('/conquistas/consulta')}
                    >
                        Consultar tarefas
                    </button>

                </div>

                <div className="conquistas-form-card conquistas-form-centralizado">

                    <h2>
                        {id ? 'Alterar informações' : 'Novo conquistas'}
                    </h2>

                    <div className="conquistas-formulario">

                        <input
                            type="text"
                            placeholder="Titulo da conquista"
                            value={titulo}
                            onChange={(e) => setTitulo(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="descricao"
                            value={descricao}
                            onChange={(e) => setDescricao(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="dataConquista"
                            value={dataConquista}
                            onChange={(e) => setDataConquista(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Categoria"
                            value={Categoria}
                            onChange={(e) => setCategoria(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Pontuacao"
                            value={pontuacao}
                            onChange={(e) => setPontuacao(e.target.value)}
                        />

                        <select
                            value={Nivel}
                            onChange={(e) => setNivel(e.target.value)}
                        >
                            <option value="Ativo">Ativa</option>
                            <option value="Inativo">Inativa</option>
                            <option value="Transferido">Transferida</option>
                        </select>

                        <button
                            className="conquistas-botao-salvar"
                            onClick={salvarConquista}
                        >
                            {id ? 'Salvar alterações' : 'Cadastrar conquista'}
                        </button>

                        <button
                            className="conquistas-botao-cancelar"
                            onClick={() => navigate('/logado')}
                        >
                            Voltar ao painel
                        </button>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default CadastroConquistas