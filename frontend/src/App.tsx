import { useState } from 'react';
import PostList from './components/PostList';
import PostForm from './components/PostForm';
import './index.css';

function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handlePostCreated = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="container">
          <h1>My Blog</h1>
        </div>
      </header>
      <main className="container main-content">
        <PostForm onPostCreated={handlePostCreated} />
        <PostList key={refreshKey} />
      </main>
    </div>
  );
}

export default App;
