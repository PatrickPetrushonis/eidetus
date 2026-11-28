import Footer from './components/Footer';
import Header from './components/Header';
import Home from './pages/Home';

const App = () => {
  return (
    <div className="layout">
      <Header />
      <main className="content">
        <Home />
      </main>
      <Footer />
    </div>
  );
};

export default App;
