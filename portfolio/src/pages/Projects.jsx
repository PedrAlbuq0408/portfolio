import Card from '../components/Card'
import { useProjetos } from '../hooks/useProjetos'

function Projects() {
  const { projetos, carregando, erro } = useProjetos()

  if (carregando) return <p>Carregando...</p>
  if (erro) return <p>{erro}</p>

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Meus projetos</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {projetos.map((p) => (
          <Card key={p.id} titulo={p.name} descricao={p.description} link={p.html_url} />
        ))}
      </div>
    </div>
  )
}

export default Projects