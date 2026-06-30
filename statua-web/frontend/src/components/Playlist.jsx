import { useState, useRef } from 'react'

export default function Playlist({ codigoSala, jogadores, onIniciar }) {
  const [musicas,      setMusicas]      = useState([])
  const [tocandoIndex, setTocandoIndex] = useState(null)
  const audioRef = useRef(null)

  function carregarArquivos(e) {
    const arquivos = Array.from(e.target.files)
    const novas = arquivos.map(f => ({
      nome: f.name.replace(/\.[^/.]+$/, ''), // remove a extensão
      url:  URL.createObjectURL(f)
    }))
    setMusicas(prev => [...prev, ...novas])
  }

  function tocarMusica(index) {
    setTocandoIndex(index)
    if (audioRef.current) {
      audioRef.current.src = musicas[index].url
      audioRef.current.play()
    }
  }

  function pararMusica() {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
    setTocandoIndex(null)
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6 max-w-lg mx-auto flex flex-col gap-6">
      <audio ref={audioRef} />

      {/* Código da sala */}
      <div className="bg-gray-800 rounded-xl p-4 text-center">
        <p className="text-gray-400 text-sm mb-1">Código da sala</p>
        <p className="text-3xl font-mono font-bold text-violet-400">{codigoSala}</p>
        <p className="text-gray-500 text-xs mt-1">Compartilhe este código com os jogadores</p>
      </div>

      {/* Playlist */}
      <div>
        <h2 className="text-xl font-bold mb-3">Playlist</h2>
        <label className="block bg-violet-600 hover:bg-violet-500 text-white text-center font-semibold py-3 rounded-xl cursor-pointer transition">
          + Adicionar músicas
          <input type="file" accept="audio/*" multiple onChange={carregarArquivos} className="hidden" />
        </label>
      </div>

      {musicas.length > 0 && (
        <div className="bg-gray-800 rounded-xl overflow-hidden">
          {musicas.map((m, i) => (
            <div
              key={i}
              className={`flex items-center justify-between p-3 border-b border-gray-700 last:border-0 ${
                tocandoIndex === i ? 'bg-violet-900/40' : ''
              }`}
            >
              <span className="text-sm truncate flex-1">
                {tocandoIndex === i ? '▶ ' : ''}{m.nome}
              </span>
              <button
                onClick={() => tocandoIndex === i ? pararMusica() : tocarMusica(i)}
                className="text-xs text-violet-400 hover:text-violet-300 ml-3"
              >
                {tocandoIndex === i ? 'Parar' : 'Tocar'}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Lista de jogadores */}
      <div className="bg-gray-800 rounded-xl p-4">
        <h3 className="font-semibold mb-3">Jogadores ({jogadores.length})</h3>
        {jogadores.length === 0 ? (
          <p className="text-gray-500 text-sm">Aguardando jogadores...</p>
        ) : (
          jogadores.map(j => (
            <div key={j.id} className="py-1 text-sm text-gray-300">• {j.nome}</div>
          ))
        )}
      </div>

      <button
        onClick={onIniciar}
        disabled={jogadores.length === 0}
        className="bg-violet-600 hover:bg-violet-500 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-semibold px-6 py-3 rounded-xl transition"
      >
        Iniciar jogo
      </button>
    </div>
  )
}