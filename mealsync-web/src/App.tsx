import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useUserStore } from './store/userStore'
import Home from './pages/Home'
import Login from './pages/Login'
import Settings from './pages/Settings'
import './App.css'

function App() {
    const { isAuthenticated } = useUserStore()

    return (
        <BrowserRouter>
            <div className="app">
                <Routes>
                    <Route
                        path="/login"
                        element={!isAuthenticated ? <Login /> : <Navigate to="/" />}
                    />
                    <Route
                        path="/"
                        element={isAuthenticated ? <Home /> : <Navigate to="/login" />}
                    />
                    <Route
                        path="/settings"
                        element={isAuthenticated ? <Settings /> : <Navigate to="/login" />}
                    />
                </Routes>
            </div>
        </BrowserRouter>
    )
}

export default App
