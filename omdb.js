const API_URL = 'https://www.omdbapi.com/';
const API_KEY = '1b370992';

async function requisitarOMDb(parametros, signal) {
  const resposta = await fetch(`${API_URL}?apikey=${API_KEY}&${parametros}`, { signal });

  if (!resposta.ok) {
    throw new Error(`Erro ao consultar a API (HTTP ${resposta.status}).`);
  }

  const dados = await resposta.json();
  if (dados.Response === 'False') {
    throw new Error(dados.Error || 'Não foi possível encontrar filmes.');
  }

  return dados;
}

export function buscarFilmes(termo, signal) {
  return requisitarOMDb(`s=${encodeURIComponent(termo)}&type=movie`, signal);
}

export function buscarDetalhesFilme(imdbID, signal) {
  return requisitarOMDb(`i=${encodeURIComponent(imdbID)}&plot=full`, signal);
}
