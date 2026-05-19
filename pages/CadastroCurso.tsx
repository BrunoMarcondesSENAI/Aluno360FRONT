import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

import './Alunos.css'

function CadastroCursos() {

    const navigate = useNavigate()
    const { id } = useParams()

    const [nome, setNome] = useState('')
    const [instituicao, setInstituicao] = useState('')
    const [carcaHoraria, setCargaHoraria] = useState('')
    const [area, setArea] = useState('')
    const [nivel, setNivel] = useState('')
    const [status, setStatus] = useState('Ativo')

    useEffect(() => {
        if (id) {
            buscarCursoPorId()
        }
    }, [id])

    async function buscarCursoPorId() {
        const response = await axios.get(
            `http://localhost:8080/cursos/${id}`
        )

        setNome(response.data.Nome)
        setInstituicao(String(response.data.instituicao))
        setCargaHoraria(response.data.cargaHoraria)
        setArea(response.data.area)
        setNivel(response.data.Nivel
        setStatus(response.data.status)
    }

    async function salvarTarefa() {

        const aluno = {
            nome,
            instituicao,
            carcaHoraria,
            area,
            nivel,
            status
        }

        if (id) {
            await axios.put(
                `http://localhost:8080/curso/${id}`,
                aluno
            )

            alert('Curso atualizado com sucesso!')
        } else {
            await axios.post(
                'http://localhost:8080/curso',
                aluno
            )

            alert('Curso cadastrada com sucesso!')
        }

        navigate('/cursos/consulta')
    }

    return (
        <div className="cursos-pagina">

            <div className="cursos-container">

                <div className="cursos-topo">

                    <div>
                        <h1>
                            {id ? 'Editar Curso' : 'Cadastro de Curso'}
                        </h1>

                        <p>
                            Preencha os dados do aluno abaixo
                        </p>
                    </div>

                    <button
                        className="cursos-botao-voltar"
                        onClick={() => navigate('/cursos/consulta')}
                    >
                        Consultar cursos
                    </button>

                </div>

                <div className="cursos-form-card cursos-form-centralizado">

                    <h2>
                        {id ? 'Alterar informações' : 'Novo cursos'}
                    </h2>

                    <div className="cursos-formulario">

                        <input
                            type="text"
                            placeholder="Nome do curso"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="instituicao"
                            value={instituicao}
                            onChange={(e) => setInstituicao(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="carga horária"
                            value={cargaHoraria}
                            onChange={(e) => setCargaHoraria(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Area"
                            value={area}
                            onChange={(e) => setArea(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="nivel"
                            value={nivel}
                            onChange={(e) => setNivel(e.target.value)}
                        />

                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                        >
                            <option value="Ativo">Ativa</option>
                            <option value="Inativo">Inativa</option>
                            <option value="Transferido">Transferida</option>
                        </select>

                        <button
                            className="cursos-botao-salvar"
                            onClick={salvarCurso}
                        >
                            {id ? 'Salvar alterações' : 'Cadastrar curso'}
                        </button>

                        <button
                            className="cursos-botao-cancelar"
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

export default CadastroCursos