import Button from './Button'

function Card({ titulo, descricao, link }) {
  return (
    <div className="border border-gray-300 rounded-lg p-4 shadow">
      <h2 className="text-xl font-bold">{titulo}</h2>
      <p className="my-3">{descricao || 'Sem descrição'}</p>
      <Button onClick={() => window.open(link, '_blank')}>Ver no GitHub</Button>
    </div>
  )
}

export default Card