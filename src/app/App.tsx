import { Route, Routes } from 'react-router-dom';
import '../App.css';
import { Counter } from '../entitiess/Counter';

function App() {

    return (
        <>
     123
            <Routes>
                <Route path="/" element={<></>} />
                <Route path="/counter" element={<Counter />} />
            </Routes>
        </>
    );
}

export default App;
