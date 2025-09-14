import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Signup from './Signup';
import Login from './Login';
function App()
{
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Signup/>} />  //home or starting route
      <Route path="/register" element={<Signup/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="*" element={<Signup/>}/>
    </Routes>
    </BrowserRouter>
  );
}
export default App;