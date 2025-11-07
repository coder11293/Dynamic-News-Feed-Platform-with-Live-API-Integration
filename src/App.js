import React, { Component } from 'react';
import Navbar from './components/Navbar';
import News from './components/News';
import Footer from './components/Footer';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';


export class App extends Component {
  apiKey ='2e94d36f4ba64d87b5ed2a0103a2ea4d'
  pageSize = 18; 

  render() {
    return (
      <Router>
      <ScrollToTop />
        <Navbar />
        <Routes>
          {/* Home Route */}
          <Route
            path="/"
            element={
              <News
                pageSize={this.pageSize}
                key="general"
                country="us"
                category="general"
                apiKey={this.apiKey}
              />
            }
          />

          {/* Business Route */}
          <Route
            path="/business"
            element={
              <News
                pageSize={this.pageSize}
                key="business"
                country="us"
                category="business"
                apiKey={this.apiKey}
              />
            }
          />

          {/* Entertainment Route */}
          <Route
            path="/entertainment"
            element={
              <News
                pageSize={this.pageSize}
                key="entertainment"
                country="us"
                category="entertainment"
                apiKey={this.apiKey}
              />
            }
          />

          {/* Health Route */}
          <Route
            path="/health"
            element={
              <News
                pageSize={this.pageSize}
                key="health"
                country="us"
                category="health"
                apiKey={this.apiKey}
              />
            }
          />

          {/* Science Route */}
          <Route
            path="/science"
            element={
              <News
                pageSize={this.pageSize}
                key="science"
                country="us"
                category="science"
                apiKey={this.apiKey}
              />
            }
          />

          {/* Sports Route */}
          <Route
            path="/sports"
            element={
              <News
                pageSize={this.pageSize}
                key="sports"
                country="us"
                category="sports"
                apiKey={this.apiKey}
              />
            }
          />

          {/* Technology Route */}
          <Route
            path="/technology"
            element={
              <News
                pageSize={this.pageSize}
                key="technology"
                country="us"
                category="technology"
                apiKey={this.apiKey}
              />
            }
          />
        </Routes>
        <Footer />
      </Router>
    );
  }
}

export default App;
