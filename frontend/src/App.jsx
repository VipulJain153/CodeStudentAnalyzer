import Navbar from './components/Navbar';
import Header from './components/Header';
import FormComponent from './components/FormComponent';
import SampleReport from './components/SampleReport';
import Footer from './components/Footer';
import "./css/App.css"

const App = () => {
  return (
    <>
      <Navbar/>
      <Header />
      <main>
      <SampleReport />
      <FormComponent />
      </main>
      <Footer />
    </>
  )
}

export default App
