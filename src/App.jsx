import { BrowserRouter } from 'react-router';
import { RecipesProvider } from './context/RecipesProvider';
import { ShoppingListProvider } from './context/ShoppingListProvider';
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
        <RecipesProvider>
          <ShoppingListProvider>
            <BrowserRouter>
              <Nav />
              <main>
                <Suspense fallback={<Loading />}>
                  <AppRoutes />
                </Suspense>
              </main>
            </BrowserRouter>
          </ShoppingListProvider>
        </RecipesProvider>
      </TimerProvider>
    </AppProvider>
  );
}

export default App;
