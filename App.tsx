
const { React } = window as any;
const { useState } = React;

// Fix: Definizione di initialFormData direttamente nel file per evitare errori di riferimento
const initialFormData = {
  clientType: 'new',
  fullName: '',
  dob: '',
  maritalStatus: 'coniugato',
  spouseAge: '',
  spouseJob: '',
  childrenCount: 0,
  childrenAges: '',
  peopleToProtect: '',
  jobCategory: 'dipendente',
  jobDetail: '',
  annualIncome: '',
  startWorkYear: '',
  savingsCapacity: '',
  patrimonyType: 'none',
  debtResidual: '',
  debtInstallment: '',
  debtEndYear: '',
  hasLifePolicy: false,
  hasAccidentPolicy: false,
  hasLTCPolicy: false,
  hasHealthPolicy: false,
  hasHomePolicy: false,
  hasProLiability: false,
  pensionFundAmount: '',
  goalHouse: false,
  goalCar: false,
  goalUniversity: false,
  goalEmergency: false,
  goalWedding: false,
  goalPension: false,
  notes: ''
};

const formatEuro = (value: string | number) => {
  if (value === '' || value === undefined || value === null) return '';
  const num = value.toString().replace(/\./g, '').replace(',', '.');
  if (isNaN(Number(num))) return value;
  return Number(num).toLocaleString('it-IT');
};

const App = () => {
  const [data, setData] = useState(initialFormData);
  const [view, setView] = useState('form');
  const [isExporting, setIsExporting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = e.target.checked;
      setData(prev => ({ ...prev, [name]: checked }));
    } else if (['annualIncome', 'savingsCapacity', 'debtResidual', 'debtInstallment', 'pensionFundAmount'].includes(name)) {
      const rawValue = value.replace(/\./g, '');
      if (rawValue === '' || !isNaN(Number(rawValue))) {
          setData(prev => ({ ...prev, [name]: rawValue }));
      }
    } else {
      setData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleReset = () => {
    if(confirm("Sei sicuro di voler cancellare tutti i dati?")) {
      setData(initialFormData);
      setView('form');
      window.scrollTo(0, 0);
    }
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      await (window as any).exportToWord(data);
    } catch (error) {
      alert("Errore export.");
    } finally {
      setIsExporting(false);
    }
  };

  const SectionTitle = ({ icon, title }) => (
    <div className="flex items-center gap-3 mb-5 border-b pb-3 border-gray-100 mt-10 first:mt-4">
      <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center">
        <i className={`fas ${icon} text-generali-red text-sm`}></i>
      </div>
      <h3 className="text-md font-bold text-gray-800 uppercase tracking-tight">{title}</h3>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 pb-16 scroll-container">
      <header className="bg-white shadow-sm border-b-4 border-generali-red sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-3 md:py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <i className="fas fa-lion text-generali-red text-2xl"></i>
            <div>
              <h1 className="text-md md:text-xl font-bold text-gray-900 leading-tight uppercase tracking-tighter">Generali Lecce Mazzini</h1>
              <p className="text-[9px] md:text-xs font-bold text-gray-400 uppercase tracking-widest">Gianluca Sabelli - Consulenti</p>
            </div>
          </div>
          <button onClick={handleReset} className="w-10 h-10 flex items-center justify-center text-gray-300 hover:text-red-600">
            <i className="fas fa-trash-alt"></i>
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 md:py-10">
        <div className="flex justify-center mb-10">
          <div className="bg-gray-200/50 p-1 rounded-2xl inline-flex">
            <button onClick={() => setView('form')} className={`px-8 py-2.5 rounded-xl text-xs font-bold uppercase transition-all ${view === 'form' ? 'bg-white shadow-md text-generali-red' : 'text-gray-500'}`}>
              Modulo
            </button>
            <button onClick={() => setView('summary')} className={`px-8 py-2.5 rounded-xl text-xs font-bold uppercase transition-all ${view === 'summary' ? 'bg-white shadow-md text-generali-red' : 'text-gray-500'}`}>
              Riepilogo
            </button>
          </div>
        </div>

        {view === 'form' ? (
          <form className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 md:p-10 space-y-2">
            <section>
              <SectionTitle icon="fa-user" title="Anagrafica Base" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <input type="text" name="fullName" value={data.fullName} onChange={handleChange} placeholder="Nome Completo" className="w-full rounded-xl border-gray-200 border p-4 outline-none focus:border-generali-red" />
                <input type="date" name="dob" value={data.dob} onChange={handleChange} className="w-full rounded-xl border-gray-200 border p-4 outline-none focus:border-generali-red" />
              </div>
            </section>

            <section>
              <SectionTitle icon="fa-users" title="Nucleo Familiare" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <select name="maritalStatus" value={data.maritalStatus} onChange={handleChange} className="w-full rounded-xl border-gray-200 border p-4 bg-white">
                  <option value="coniugato">Coniugato/a</option>
                  <option value="convivente">Convivente</option>
                  <option value="single">Single</option>
                  <option value="divorziato">Divorziato/a</option>
                </select>
                <input type="number" name="childrenCount" value={data.childrenCount} onChange={handleChange} placeholder="N° Figli" className="w-full rounded-xl border-gray-200 border p-4" />
                <input type="text" name="childrenAges" value={data.childrenAges} onChange={handleChange} placeholder="Età Figli (es. 5, 8)" className="w-full rounded-xl border-gray-200 border p-4" />
              </div>
            </section>

            <section>
              <SectionTitle icon="fa-briefcase" title="Lavoro & Reddito" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <select name="jobCategory" value={data.jobCategory} onChange={handleChange} className="w-full rounded-xl border-gray-200 border p-4 bg-white">
                  <option value="dipendente">Dipendente Privato</option>
                  <option value="pubblico">Dipendente Pubblico</option>
                  <option value="imprenditore">Imprenditore</option>
                  <option value="libero_prof">Libero Professionista</option>
                  <option value="pensionato">Pensionato</option>
                </select>
                <input type="text" name="annualIncome" value={formatEuro(data.annualIncome)} onChange={handleChange} placeholder="Reddito Annuo Lordo (€)" className="w-full rounded-xl border-gray-200 border p-4 font-bold" />
                <input type="text" name="savingsCapacity" value={formatEuro(data.savingsCapacity)} onChange={handleChange} placeholder="Capacità Risparmio Mensile (€)" className="w-full rounded-xl border-green-200 border p-4 text-green-700 bg-green-50/30" />
              </div>
            </section>

            <section>
              <SectionTitle icon="fa-shield-heart" title="Audit Tutele Già Attive" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { key: 'hasLifePolicy', label: 'Vita (TCM)' },
                  { key: 'hasAccidentPolicy', label: 'Infortuni' },
                  { key: 'hasLTCPolicy', label: 'LTC' },
                  { key: 'hasHealthPolicy', label: 'Malattia' },
                  { key: 'hasHomePolicy', label: 'Casa' },
                  { key: 'hasProLiability', label: 'Professional' }
                ].map(item => (
                  <label key={item.key} className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all ${data[item.key] ? 'bg-red-50 border-red-200' : 'bg-gray-50 border-transparent'}`}>
                    <span className="text-sm font-bold">{item.label}</span>
                    <input type="checkbox" name={item.key} checked={data[item.key]} onChange={handleChange} className="w-5 h-5 accent-generali-red" />
                  </label>
                ))}
              </div>
            </section>

            <div className="pt-10">
              <textarea name="notes" value={data.notes} onChange={handleChange} rows={4} className="w-full rounded-2xl border-gray-200 border p-5 outline-none focus:ring-4 focus:ring-red-50 text-sm" placeholder="Note aggiuntive..."></textarea>
              <button type="button" onClick={() => { setView('summary'); window.scrollTo(0, 0); }} className="w-full bg-generali-red text-white font-black py-5 mt-6 rounded-2xl shadow-xl hover:bg-generali-dark transition-all uppercase tracking-widest text-sm">
                Vai al Riepilogo
              </button>
            </div>
          </form>
        ) : (
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 space-y-8">
            <h2 className="text-3xl font-black text-gray-900 uppercase">{data.fullName || 'Nuovo Cliente'}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-slate-50 p-6 rounded-2xl">
                <p className="text-[10px] font-black text-gray-400 uppercase mb-2">Reddito Annuo</p>
                <p className="text-2xl font-black text-gray-800">€ {formatEuro(data.annualIncome)}</p>
              </div>
              <div className="bg-green-50 p-6 rounded-2xl">
                <p className="text-[10px] font-black text-green-600 uppercase mb-2">Risparmio</p>
                <p className="text-2xl font-black text-green-700">€ {formatEuro(data.savingsCapacity)}</p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row gap-4">
              <button onClick={() => setView('form')} className="flex-1 bg-white border-2 border-gray-200 text-gray-600 font-black py-5 rounded-2xl uppercase text-xs">Modifica</button>
              <button onClick={handleExport} disabled={isExporting} className="flex-1 bg-blue-700 text-white font-black py-5 rounded-2xl shadow-xl uppercase text-xs">
                {isExporting ? "Generazione..." : "Scarica Word"}
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

(window as any).App = App;
export default App;
