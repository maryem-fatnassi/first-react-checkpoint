// import {Card, Button } from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from "./components/Header";
import Cards from './components/Cards';

function App() {
  return (
    <>
      <div className="App">
       <Header />
       <h1 className="text-center my-4">
        Welcome to My First React App
       </h1>
       <div className='d-flex justify-content-center'>
          <Cards img='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQq-a_h3dT8zDuLa3bxoayHX9jrgXVIiZB-A&s' title='Card Title' text='Some quick example text to build on the card title and make up the
          bulk of the cards content.' link='Card Link'
          />
          <Cards img='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQq-a_h3dT8zDuLa3bxoayHX9jrgXVIiZB-A&s' title='Card Title' text='Some quick example text to build on the card title and make up the
           bulk of the cards content.' link='Card Link'
          />
          <Cards img='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQq-a_h3dT8zDuLa3bxoayHX9jrgXVIiZB-A&s' title='Card Title' text='Some quick example text to build on the card title and make up the
           bulk of the cards content.' link='Card Link'
          />
       </div>
     </div> 
    </>
  );
}

export default App;
