import { useEffect, useState } from 'react'
import { buscarProjetos } from '../services/api'

export function useProjetos() {
  const [projetos, setProjetos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    buscarProjetos()
      .then((dados) => setProjetos(dados))
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false))
  }, [])

  return { projetos, carregando, erro }
}