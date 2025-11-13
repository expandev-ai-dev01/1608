export const HomePage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Bem-vindo à Agenda de Contatos</h2>
        <p className="text-lg text-gray-600 mb-8">
          Gerencie seus contatos de forma segura e organizada
        </p>
        <div className="flex gap-4 justify-center">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
            Ver Contatos
          </button>
          <button className="bg-gray-200 text-gray-900 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors">
            Adicionar Contato
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
