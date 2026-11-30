import { BrowserRouter } from 'react-router';
import { RecipeProvider } from './context/RecipeProvider';
import { AppProvider } from './context/StoreContext';
import { TimerProvider } from './context/TimerProvider';
import AppRoutes from './router/AppRouter';
import Nav from './components/Nav/Nav';
import Loading from './components/Loading/Loading';
import { Suspense } from 'react';

function App() {
  return (
    <AppProvider>
      <TimerProvider>
        <RecipeProvider>
          <BrowserRouter>
            <Nav />
            <main>
              <Suspense fallback={<Loading />}>
                <AppRoutes />
              </Suspense>
            </main>
          </BrowserRouter>
        </RecipeProvider>
      </TimerProvider>
    </AppProvider>
  );
}

export default App;
