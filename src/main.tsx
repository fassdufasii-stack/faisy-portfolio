import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

try {
    ReactDOM.createRoot(document.getElementById('root')!).render(
        <React.StrictMode>
            <App />
        </React.StrictMode>,
    )
} catch (e: any) {
    document.getElementById('root')!.innerHTML = '<h1 style="color: red; padding: 50px;">REACT CRASHED: ' + (e?.message || 'Unknown Error') + '</h1>';
}
