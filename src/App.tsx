import { ToastProvider } from './contexts/ToastContext';
import { Router } from './router/Router';

function App() {
  return (
    <ToastProvider>
      <Router />
    </ToastProvider>
  );
}
export default App;
