import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './App/MyRecipe/MyRecipe.css';
import './components/Book/Book.css';
import './components/Book/Pages/Page.css';
import App from './App.jsx';
import { seedSampleRecipes } from './utils/seedSampleRecipes';

const container = document.getElementById('root');

async function bootstrap() {
  createRoot(container).render(
    <StrictMode>
      <App />
    </StrictMode>
  );

  try {
    await seedSampleRecipes();
  } catch (error) {
    console.error('Failed to seed sample recipes:', error);
  }
}

bootstrap();
