import React, { useState, useEffect } from 'react';
import Home from './pages/Home';
import LegalPage from './pages/LegalPage';
import OabFloatingBadge from './components/features/OabFloatingBadge';

// Simple Router implementation since environment doesn't support package installation
const App: React.FC = () => {
  // Use a safe check for window to prevent SSR/Build crashes
  const [route, setRoute] = useState(typeof window !== 'undefined' ? window.location.pathname : '/');

  useEffect(() => {
    // Ensure this only runs on client side
    if (typeof window === 'undefined') return;

    const handlePopState = () => setRoute(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', path);
      setRoute(path);
      window.scrollTo(0, 0);
    }
  };

  // Legal Content
  const privacyContent = (
    <div className="space-y-4">
      <p>A sua privacidade é importante para nós. É política do ADV. Rubens Ferreira de Carvalho Barbosa respeitar a sua privacidade em relação a qualquer informação que possamos coletar no site.</p>
      <h3>Coleta de Dados</h3>
      <p>Solicitamos informações pessoais apenas quando realmente precisamos delas para lhe fornecer um serviço. Fazemo-lo por meios justos e legais, com o seu conhecimento e consentimento.</p>
      <h3>Uso de Dados</h3>
      <p>Apenas retemos as informações coletadas pelo tempo necessário para fornecer o serviço solicitado. Quando armazenamos dados, protegemos dentro de meios comercialmente aceitáveis para evitar perdas e roubos.</p>
    </div>
  );

  const termsContent = (
    <div className="space-y-4">
      <h3>1. Termos</h3>
      <p>Ao acessar ao site ADV. Rubens Ferreira de Carvalho Barbosa, concorda em cumprir estes termos de serviço, todas as leis e regulamentos aplicáveis.</p>
      <h3>2. Uso de Licença</h3>
      <p>É concedida permissão para baixar temporariamente uma cópia dos materiais (informações ou software) no site, apenas para visualização transitória pessoal e não comercial.</p>
    </div>
  );

  const cookiesContent = (
    <div className="space-y-4">
      <h3>O que são cookies?</h3>
      <p>Como é prática comum em quase todos os sites profissionais, este site usa cookies, que são pequenos arquivos baixados no seu computador, para melhorar sua experiência.</p>
      <h3>Desativar cookies</h3>
      <p>Você pode impedir a configuração de cookies ajustando as configurações do seu navegador (consulte a Ajuda do navegador para saber como fazer isso).</p>
    </div>
  );

  const renderRoute = () => {
    switch (route) {
      case '/':
        return <Home onNavigate={navigate} />;
      case '/politica-de-privacidade':
        return <LegalPage title="Política de Privacidade" content={privacyContent} onNavigate={navigate} />;
      case '/termos-de-uso':
        return <LegalPage title="Termos de Uso" content={termsContent} onNavigate={navigate} />;
      case '/aviso-de-cookies':
        return <LegalPage title="Aviso de Cookies" content={cookiesContent} onNavigate={navigate} />;
      default:
        // Fallback for 404 handled by Home or custom 404
        return <Home onNavigate={navigate} />; 
    }
  };

  return (
    <div className="antialiased text-gray-900 relative">
      {renderRoute()}
      <OabFloatingBadge />
    </div>
  );
};

export default App;