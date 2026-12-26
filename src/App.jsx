
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';
import CompA from './ComponentA.jsx';
import CompB from './ComponentB.jsx';
import CompC from './ComponentC.jsx';

import './ComponentA.css';
import './ComponentB.css';
import './ComponentC.css';

function Navigation() {
    const navigate = useNavigate();

    return (
        <div>
            <button onClick={() => navigate('/a')}>Component A</button>
            <button onClick={() => navigate('/b')}>Component B</button>
            <button onClick={() => navigate('/c')}>Component C</button>
        </div>
    );
}

function App() {
    return (
        <>
            <BrowserRouter>
                <Navigation />

                <Routes>
                    <Route path="/a" element={<CompA />} />
                    <Route path="/b" element={<CompB />} />
                    <Route path="/c" element={<CompC />} />
                </Routes>
            </BrowserRouter>
        </>
    );
}

export default App;
