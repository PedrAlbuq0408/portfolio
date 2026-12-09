const USUARIO = 'PedrAlbuq0408'

export async function buscarProjetos() {
  const resposta = await fetch(`https://api.github.com/users/${USUARIO}/repos?sort=updated`)

  if (!resposta.ok) {
    throw new Error('Não foi possível buscar os projetos')
  }

  return resposta.json()
}