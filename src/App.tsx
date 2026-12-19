import { BrowserRouter as Router, Routes, Route, useParams } from 'react-router-dom';

import { Layout } from './components/Layout';
import { findAffinity } from './data/affinities';
import Affinities from './pages/Affinities';
import Affinity from './pages/Affinity';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Quiz from './pages/Quiz';

// One affinity page: the page for the slug in the address, or the not-found page for any other slug.
function AffinityRoute() {
  const affinity = findAffinity(useParams().slug);
  return affinity ? (
    <Layout pagename={affinity.name}>
      <Affinity affinity={affinity} />
    </Layout>
  ) : (
    <Layout pagename="Page Not Found">
      <NotFound />
    </Layout>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <Layout pagename="Home">
            <Home />
          </Layout>
        } />

        <Route path="/affinities" element={
          <Layout pagename="The Affinities">
            <Affinities />
          </Layout>
        } />

        <Route path="/affinities/quiz" element={
          <Layout pagename="Affinity Quiz">
            <Quiz />
          </Layout>
        } />

        <Route path="/affinities/:slug" element={<AffinityRoute />} />

        {/* 404 page */}
        <Route path="*" element={
          <Layout pagename="Page Not Found">
            <NotFound />
          </Layout>
        } />
      </Routes>
    </Router>
  );
}

export default App;
