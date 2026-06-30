import { io } from 'socket.io-client'

// Em produção, defina VITE_SERVER_URL no painel da Vercel
const URL = import.meta.env.VITE_SERVER_URL || 'http://localhost:3001'

export const socket = io(URL, { autoConnect: false })