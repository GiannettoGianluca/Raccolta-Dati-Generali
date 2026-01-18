
// Rimossi gli import perché usiamo le versioni UMD caricate globalmente
const { React, ReactDOM } = window as any;

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = (window as any).ReactDOM.createRoot(rootElement);
  // Utilizziamo window.App dato che viene esportato globalmente da App.tsx
  const App = (window as any).App;
  root.render(
    <React.StrictMode>
      {App ? <App /> : <div>Loading...</div>}
    </React.StrictMode>
  );
}
