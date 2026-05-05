import { useEffect, useState, FormEvent, useMemo } from 'react';
import { 
  Phone, Mail, Calendar, MessageSquare, ArrowLeft, Settings, 
  Save, LogOut, Lock, Archive, Trash2, Download, RefreshCcw, 
  Search, Filter, CheckCircle, XCircle, Clock, Star, MoreVertical
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged, User } from 'firebase/auth';
import { 
  collection, getDocs, doc, setDoc, query, orderBy, getDoc, 
  updateDoc, deleteDoc, writeBatch, deleteField 
} from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { Lead } from '../types';

type LeadStatus = 'novos' | 'interessou' | 'não_interessou' | 'fechado';

interface Column {
  id: LeadStatus;
  title: string;
  icon: any;
  color: string;
}

const COLUMNS: Column[] = [
  { id: 'novos', title: 'Novos', icon: Clock, color: 'bg-blue-100 text-blue-800' },
  { id: 'interessou', title: 'Interessou', icon: Star, color: 'bg-yellow-100 text-yellow-800' },
  { id: 'não_interessou', title: 'Não interessou', icon: XCircle, color: 'bg-red-100 text-red-800' },
  { id: 'fechado', title: 'Fechado', icon: CheckCircle, color: 'bg-green-100 text-green-800' },
];

export default function AdminPanel() {
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'kanban' | 'archived' | 'settings'>('kanban');
  const [settings, setSettings] = useState({
    facebookPixel: '',
    googleTagManager: ''
  });
  const [savingSettings, setSavingSettings] = useState(false);
  
  // Filters for archived and active leads
  const [searchQuery, setSearchQuery] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [serviceFilter, setServiceFilter] = useState('');

  // Scheduling State
  const [schedulingLead, setSchedulingLead] = useState<Lead | null>(null);
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleNotes, setScheduleNotes] = useState('');

  const services = [
    "Criação de Site",
    "Landing Page",
    "Aplicativo",
    "Tráfego Pago",
    "Mídia Social",
    "Logo Profissional",
    "Outro"
  ];

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        fetchData();
      } else {
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, []);

  const fetchData = async () => {
    if (!db) return;
    
    setLoading(true);
    try {
      const leadsQuery = query(collection(db, 'leads'), orderBy('created_at', 'desc'));
      const querySnapshot = await getDocs(leadsQuery);
      const leadsData = querySnapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          status: data.status || 'novos',
          archived: data.archived || false
        };
      }) as Lead[];
      setLeads(leadsData);

      const settingsDoc = await getDoc(doc(db, 'settings', 'config'));
      if (settingsDoc.exists()) {
        setSettings(settingsDoc.data() as any);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoginError('');
    
    try {
      if (!auth) throw new Error('Firebase não configurado.');
      const emailToUse = email === 'Agiliza@' ? 'agiliza@agiliza.com.br' : email;
      await signInWithEmailAndPassword(auth, emailToUse, password);
    } catch (error: any) {
      console.error('Login error:', error);
      setLoginError('Usuário ou senha incorretos.');
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const updateLeadStatus = async (leadId: string, newStatus: LeadStatus) => {
    if (!db) return;
    try {
      await updateDoc(doc(db, 'leads', leadId), { status: newStatus });
      setLeads(prev => prev.map(l => l.id === leadId ? { ...l, status: newStatus } : l));
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const handleScheduleLead = async () => {
    if (!db || !schedulingLead) return;
    try {
      await updateDoc(doc(db, 'leads', schedulingLead.id), {
        scheduledDate: scheduleDate,
        reminderNotes: scheduleNotes
      });
      setLeads(prev => prev.map(l => l.id === schedulingLead.id ? { 
        ...l, 
        scheduledDate: scheduleDate, 
        reminderNotes: scheduleNotes 
      } : l));
      setSchedulingLead(null);
      setScheduleDate('');
      setScheduleNotes('');
      alert('Lembrete agendado com sucesso!');
    } catch (error) {
      console.error('Error scheduling lead:', error);
      alert('Erro ao agendar.');
    }
  };

  const archiveLead = async (leadId: string) => {
    if (!db) return;
    try {
      await updateDoc(doc(db, 'leads', leadId), { archived: true });
      setLeads(prev => prev.map(l => l.id === leadId ? { ...l, archived: true } : l));
    } catch (error) {
      console.error('Error archiving lead:', error);
    }
  };

  const restoreLead = async (leadId: string) => {
    if (!db) return;
    try {
      await updateDoc(doc(db, 'leads', leadId), { archived: false });
      setLeads(prev => prev.map(l => l.id === leadId ? { ...l, archived: false } : l));
    } catch (error) {
      console.error('Error restoring lead:', error);
    }
  };

  const deleteLeadPermanently = async (leadId: string) => {
    if (!db || !window.confirm('Excluir permanentemente este lead?')) return;
    try {
      await deleteDoc(doc(db, 'leads', leadId));
      setLeads(prev => prev.filter(l => l.id !== leadId));
    } catch (error) {
      console.error('Error deleting lead:', error);
    }
  };

  const archiveAllActive = async () => {
    if (!db || !window.confirm('Arquivar todos os leads do painel principal?')) return;
    const activeLeads = leads.filter(l => !l.archived);
    if (activeLeads.length === 0) return;

    try {
      const batch = writeBatch(db);
      activeLeads.forEach(lead => {
        batch.update(doc(db, 'leads', lead.id), { archived: true });
      });
      await batch.commit();
      setLeads(prev => prev.map(l => !l.archived ? { ...l, archived: true } : l));
    } catch (error) {
      console.error('Error archiving all:', error);
    }
  };

  const clearMainPanel = async () => {
    if (!db || !window.confirm('ATENÇÃO: Isso excluirá permanentemente todos os leads visíveis no painel principal. Deseja continuar?')) return;
    const activeLeads = leads.filter(l => !l.archived);
    if (activeLeads.length === 0) return;

    try {
      const batch = writeBatch(db);
      activeLeads.forEach(lead => {
        batch.delete(doc(db, 'leads', lead.id));
      });
      await batch.commit();
      setLeads(prev => prev.filter(l => l.archived));
    } catch (error) {
      console.error('Error clearing panel:', error);
    }
  };

  const deleteArchived = async () => {
    if (!db || !window.confirm('ATENÇÃO: Isso excluirá permanentemente todos os leads arquivados. Deseja continuar?')) return;
    const archivedLeads = leads.filter(l => l.archived);
    if (archivedLeads.length === 0) return;

    try {
      const batch = writeBatch(db);
      archivedLeads.forEach(lead => {
        batch.delete(doc(db, 'leads', lead.id));
      });
      await batch.commit();
      setLeads(prev => prev.filter(l => !l.archived));
    } catch (error) {
      console.error('Error deleting archived:', error);
    }
  };

  const exportLeads = (format: 'csv' | 'json') => {
    const leadsToExport = leads.filter(l => activeTab === 'archived' ? l.archived : !l.archived);
    
    let content = '';
    let mimeType = '';
    let fileName = '';

    if (format === 'json') {
      content = JSON.stringify(leadsToExport, null, 2);
      mimeType = 'application/json';
      fileName = `leads_export_${new Date().toISOString().split('T')[0]}.json`;
    } else {
      const headers = ['Data', 'Nome', 'Status', 'Email', 'Telefone', 'Interesse', 'Mensagem', 'Data Agendada', 'Notas'];
      const rows = leadsToExport.map(l => [
        new Date(l.created_at).toLocaleString('pt-BR'),
        l.name,
        l.status,
        l.email,
        l.phone,
        l.service,
        l.message.replace(/\n/g, ' '),
        l.scheduledDate || '',
        l.reminderNotes || ''
      ]);
      content = [headers, ...rows].map(row => row.join(',')).join('\n');
      mimeType = 'text/csv;charset=utf-8;';
      fileName = `leads_export_${new Date().toISOString().split('T')[0]}.csv`;
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(url);
  };

  const filteredArchivedLeads = useMemo(() => {
    return leads
      .filter(l => l.archived)
      .filter(l => {
        const matchesSearch = l.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             l.email.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesDate = !dateFilter || l.created_at.startsWith(dateFilter);
        return matchesSearch && matchesDate;
      });
  }, [leads, searchQuery, dateFilter]);

  const activeLeadsFiltered = useMemo(() => {
    return leads
      .filter(l => !l.archived)
      .filter(l => !serviceFilter || l.service === serviceFilter);
  }, [leads, serviceFilter]);

  const activeLeadsByStatus = useMemo(() => {
    const grouped: Record<LeadStatus, Lead[]> = {
      novos: [],
      interessou: [],
      não_interessou: [],
      fechado: []
    };
    activeLeadsFiltered.forEach(l => {
      grouped[l.status || 'novos'].push(l);
    });
    return grouped;
  }, [activeLeadsFiltered]);

  const handleSaveSettings = async () => {
    setSavingSettings(true);
    try {
      if (!db) throw new Error("Erro: Banco de dados não inicializado.");
      await setDoc(doc(db, 'settings', 'config'), settings, { merge: true });
      alert('Configurações salvas com sucesso!');
    } catch (error: any) {
      console.error('Error saving settings:', error);
      alert(`Erro ao salvar: ${error.message || "Erro desconhecido"}`);
    } finally {
      setSavingSettings(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
          <div className="bg-primary p-8 text-center text-white">
            <h2 className="text-2xl font-bold">Área Administrativa</h2>
            <p className="opacity-80 mt-2">Faça login para continuar</p>
          </div>
          <form onSubmit={handleLogin} className="p-8 space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Usuário</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 outline-none"
                  placeholder="Seu usuário"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Senha</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 outline-none"
                  placeholder="Sua senha"
                  required
                />
              </div>
            </div>
            {loginError && <div className="text-red-500 text-sm text-center">{loginError}</div>}
            <button type="submit" className="w-full bg-slate-900 text-white font-bold py-3 rounded-lg hover:bg-slate-800">
              Entrar
            </button>
            <div className="text-center"><Link to="/" className="text-sm text-slate-500">Voltar ao site</Link></div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-8 py-4 sticky top-0 z-30">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link to="/" className="p-2 hover:bg-slate-100 rounded-full"><ArrowLeft size={24} /></Link>
            <h1 className="text-2xl font-bold text-slate-900 hidden sm:block">Painel Agiliza</h1>
            <button 
              onClick={fetchData}
              title="Atualizar Leads"
              className="p-2 text-slate-500 hover:text-primary hover:bg-purple-50 rounded-lg transition-all"
            >
              <RefreshCcw size={20} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>
          
          <div className="flex items-center gap-2 flex-wrap justify-end">
            <button 
              onClick={() => setActiveTab('kanban')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'kanban' ? 'bg-primary text-white' : 'hover:bg-slate-100'}`}
            >
              Painel Principal
            </button>
            <button 
              onClick={() => setActiveTab('archived')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'archived' ? 'bg-primary text-white' : 'hover:bg-slate-100'}`}
            >
              Leads Arquivados
            </button>
            <button 
              onClick={() => setActiveTab('settings')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'settings' ? 'bg-primary text-white' : 'hover:bg-slate-100'}`}
            >
              <Settings size={18} />
            </button>
            <button onClick={handleLogout} className="p-2 text-red-500 hover:bg-red-50 rounded-lg"><LogOut size={20} /></button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-hidden flex flex-col">
        {loading ? (
          <div className="flex-1 flex items-center justify-center"><RefreshCcw className="animate-spin text-primary" size={40} /></div>
        ) : activeTab === 'kanban' ? (
          <div className="flex flex-col gap-6 h-full">
            {/* Kanban Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <h2 className="text-lg font-semibold text-slate-700">Fluxo de Leads Ativos</h2>
                <select 
                  value={serviceFilter}
                  onChange={(e) => setServiceFilter(e.target.value)}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 text-sm font-medium outline-none bg-white focus:ring-2 focus:ring-primary/20"
                >
                  <option value="">Todos os Serviços</option>
                  {services.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={archiveAllActive}
                  className="flex items-center gap-2 px-4 py-2 bg-slate-200 text-slate-700 rounded-lg text-sm font-semibold hover:bg-slate-300"
                >
                  <Archive size={16} /> Arquivar Todos
                </button>
                <button 
                  onClick={clearMainPanel}
                  className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg text-sm font-semibold hover:bg-red-100"
                >
                  <Trash2 size={16} /> Limpar Painel
                </button>
                <div className="w-px h-8 bg-slate-200 mx-2" />
                <div className="flex rounded-lg overflow-hidden border border-slate-200">
                  <button onClick={() => exportLeads('csv')} className="px-3 py-2 bg-white hover:bg-slate-50 border-r border-slate-200 text-xs font-bold text-slate-600 flex items-center gap-1"><Download size={14} /> CSV</button>
                  <button onClick={() => exportLeads('json')} className="px-3 py-2 bg-white hover:bg-slate-50 text-xs font-bold text-slate-600 flex items-center gap-1"><Download size={14} /> JSON</button>
                </div>
              </div>
            </div>

            {/* Kanban Board */}
            <div className="flex flex-1 gap-6 overflow-x-auto pb-4 items-start min-h-[500px]">
              {COLUMNS.map(column => (
                <div key={column.id} className="flex-shrink-0 w-80 flex flex-col h-full max-h-full">
                  <div className={`p-4 rounded-t-xl border-b-2 flex items-center justify-between ${column.color}`}>
                    <div className="flex items-center gap-2 font-bold">
                      <column.icon size={18} />
                      {column.title}
                    </div>
                    <span className="text-xs font-black opacity-50 bg-black/10 px-2 py-0.5 rounded-full">
                      {activeLeadsByStatus[column.id].length}
                    </span>
                  </div>
                  <div className="flex-1 bg-slate-100/50 p-3 rounded-b-xl border border-slate-200 overflow-y-auto space-y-3">
                    {activeLeadsByStatus[column.id].map(lead => (
                      <LeadCard 
                        key={lead.id} 
                        lead={lead} 
                        onArchive={() => archiveLead(lead.id)}
                        onUpdateStatus={(st) => updateLeadStatus(lead.id, st)}
                        onSchedule={() => {
                          setSchedulingLead(lead);
                          setScheduleDate(lead.scheduledDate || '');
                          setScheduleNotes(lead.reminderNotes || '');
                        }}
                      />
                    ))}
                    {activeLeadsByStatus[column.id].length === 0 && (
                      <div className="text-center py-8 text-slate-400 text-sm border-2 border-dashed border-slate-200 rounded-xl">Vazio</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : activeTab === 'archived' ? (
          <div className="flex flex-col gap-6 h-full max-w-6xl mx-auto w-full">
             {/* Archived Toolbar */}
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2"><Archive size={20} /> Leads Arquivados</h2>
                <div className="flex gap-2">
                  <button onClick={() => exportLeads('csv')} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-bold flex items-center gap-2"><Download size={18} /> Exportar Backup</button>
                  <button onClick={deleteArchived} className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-bold flex items-center gap-2"><Trash2 size={18} /> Excluir Todos</button>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <div className="flex-1 min-w-[200px] relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="text" 
                    placeholder="Buscar por nome ou email..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 outline-none"
                  />
                </div>
                <div className="w-48 relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="date" 
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 outline-none"
                  />
                </div>
                {(searchQuery || dateFilter) && (
                  <button onClick={() => {setSearchQuery(''); setDateFilter('');}} className="p-2 text-slate-500 hover:text-red-500"><RefreshCcw size={20}/></button>
                )}
              </div>
            </div>

            {/* Archived List */}
            <div className="flex-1 overflow-y-auto space-y-4 pr-2">
              {filteredArchivedLeads.map(lead => (
                <div key={lead.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-6 items-start md:items-center justify-between hover:border-primary/30 transition-colors">
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-3">
                      <h4 className="font-bold text-slate-900 text-lg">{lead.name}</h4>
                      <span className="text-xs uppercase font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-500">
                        Status Original: {lead.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-slate-500 text-sm">
                      <span className="flex items-center gap-1"><Mail size={14} /> {lead.email}</span>
                      <span className="flex items-center gap-1"><Phone size={14} /> {lead.phone}</span>
                      <span className="flex items-center gap-1"><Calendar size={14} /> {new Date(lead.created_at).toLocaleDateString('pt-BR')}</span>
                      <span className="flex items-center gap-1 font-semibold text-primary">{lead.service}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => restoreLead(lead.id)}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-bold hover:bg-blue-100"
                    >
                      <RefreshCcw size={16} /> Restaurar
                    </button>
                    <button 
                      onClick={() => deleteLeadPermanently(lead.id)}
                      className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg text-sm font-bold hover:bg-red-100"
                    >
                      <Trash2 size={16} /> Excluir
                    </button>
                  </div>
                </div>
              ))}
              {filteredArchivedLeads.length === 0 && (
                <div className="text-center py-20 text-slate-400 font-medium">Nenhum lead arquivado encontrado.</div>
              )}
            </div>
          </div>
        ) : (
          <div className="max-w-xl mx-auto w-full bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-2"><Settings size={24} /> Configurações Gerais</h2>
             <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">ID do Pixel do Facebook</label>
                <input
                  type="text"
                  value={settings.facebookPixel}
                  onChange={(e) => setSettings(prev => ({ ...prev, facebookPixel: e.target.value }))}
                  placeholder="Ex: 1234567890"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">ID do Google Tag Manager</label>
                <input
                  type="text"
                  value={settings.googleTagManager}
                  onChange={(e) => setSettings(prev => ({ ...prev, googleTagManager: e.target.value }))}
                  placeholder="Ex: GTM-XXXXXXX"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                />
              </div>
              <button 
                onClick={handleSaveSettings}
                disabled={savingSettings}
                className="w-full py-4 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                {savingSettings ? 'Salvando...' : 'Salvar Alterações'}
                {!savingSettings && <Save size={20} />}
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Scheduling Modal */}
      <AnimatePresence>
        {schedulingLead && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-200"
            >
              <div className="bg-primary p-6 text-white">
                <h3 className="text-xl font-bold flex items-center gap-2"><Calendar size={20} /> Agendar Retorno</h3>
                <p className="opacity-80 text-sm mt-1">Lead: {schedulingLead.name}</p>
              </div>
              
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Data e Hora de Retorno</label>
                  <input 
                    type="datetime-local" 
                    value={scheduleDate}
                    onChange={(e) => setScheduleDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">O que tratar com o lead?</label>
                  <textarea 
                    rows={4}
                    value={scheduleNotes}
                    placeholder="Ex: Ligar para fechar orçamento de Tráfego Pago..."
                    onChange={(e) => setScheduleNotes(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                  />
                </div>
                
                <div className="flex gap-3 pt-2">
                  <button 
                    onClick={() => setSchedulingLead(null)}
                    className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-all"
                  >
                    Cancelar
                  </button>
                  <button 
                    onClick={handleScheduleLead}
                    className="flex-1 py-3 bg-primary hover:bg-primary-dark text-white font-bold rounded-xl shadow-lg shadow-primary/20 transition-all"
                  >
                    Salvar Agendamento
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface LeadCardProps {
  lead: Lead;
  onArchive: () => Promise<void> | void;
  onUpdateStatus: (st: LeadStatus) => Promise<void> | void;
  onSchedule: () => void;
  key?: string | number;
}

function LeadCard({ lead, onArchive, onUpdateStatus, onSchedule }: LeadCardProps) {
  const [showStatusMenu, setShowStatusMenu] = useState(false);

  const whatsappLink = useMemo(() => {
    const cleanPhone = lead.phone.replace(/\D/g, '');
    const finalPhone = cleanPhone.length <= 11 ? `55${cleanPhone}` : cleanPhone;
    return `https://wa.me/${finalPhone}`;
  }, [lead.phone]);

  const isLate = useMemo(() => {
    if (!lead.scheduledDate) return false;
    return new Date(lead.scheduledDate) <= new Date();
  }, [lead.scheduledDate]);

  const serviceColors: Record<string, string> = {
    "Criação de Site": "bg-purple-100 text-purple-700 border-purple-200",
    "Landing Page": "bg-blue-100 text-blue-700 border-blue-200",
    "Aplicativo": "bg-indigo-100 text-indigo-700 border-indigo-200",
    "Tráfego Pago": "bg-orange-100 text-orange-700 border-orange-200",
    "Mídia Social": "bg-pink-100 text-pink-700 border-pink-200",
    "Logo Profissional": "bg-emerald-100 text-emerald-700 border-emerald-200",
    "Outro": "bg-slate-100 text-slate-700 border-slate-200"
  };

  return (
    <div className={`bg-white p-4 rounded-xl shadow-sm border-2 transition-all group relative ${isLate ? 'border-red-400 bg-red-50/20' : 'border-slate-200 hover:border-primary/40'}`}>
      {isLate && (
        <div className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full shadow-lg animate-pulse z-10">
          <Clock size={12} />
        </div>
      )}

      <div className="flex justify-between items-start gap-2 mb-2">
        <div className="flex-1">
          <h4 className="font-bold text-slate-900 leading-tight mb-1">{lead.name}</h4>
          <span className={`text-[10px] uppercase font-black px-1.5 py-0.5 rounded border ${serviceColors[lead.service] || serviceColors["Outro"]}`}>
            {lead.service}
          </span>
        </div>
        <button 
          onClick={onArchive}
          className="p-1 text-slate-300 hover:text-orange-500 rounded hover:bg-orange-50"
          title="Arquivar Lead"
        >
          <Archive size={16} />
        </button>
      </div>
      
      <div className="space-y-1 my-3">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Phone size={12} /> {lead.phone}
        </div>
        {lead.scheduledDate && (
          <div className={`flex flex-col gap-1 p-2 rounded-lg text-xs mt-2 ${isLate ? 'bg-red-100 text-red-700' : 'bg-primary/5 text-primary'}`}>
            <div className="flex items-center gap-1 font-bold">
              <Clock size={12} /> 
              {new Date(lead.scheduledDate).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}
            </div>
            {lead.reminderNotes && <div className="italic opacity-80 line-clamp-2">{lead.reminderNotes}</div>}
          </div>
        )}
        <div className="text-[10px] text-slate-400 pt-1">
          Recebido em: {new Date(lead.created_at).toLocaleDateString('pt-BR')}
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 mt-4 pt-4 border-t border-slate-100">
        <a 
          href={whatsappLink} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg text-[10px] font-bold text-center flex items-center justify-center gap-1 transition-all"
        >
          <MessageSquare size={12} /> WhatsApp
        </a>
        
        <button 
          onClick={onSchedule}
          className="p-2 bg-primary/10 hover:bg-primary text-primary hover:text-white rounded-lg transition-all"
          title="Agendar Retorno"
        >
          <Calendar size={14} />
        </button>

        <div className="relative">
          <button 
            onClick={() => setShowStatusMenu(!showStatusMenu)}
            className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg"
          >
            <MoreVertical size={14} />
          </button>
          
          <AnimatePresence>
            {showStatusMenu && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowStatusMenu(false)} />
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95, y: -10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                  className="absolute bottom-full right-0 mb-2 w-48 bg-white rounded-xl shadow-xl border border-slate-200 z-50 overflow-hidden"
                >
                  <div className="p-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Mover para</div>
                  {COLUMNS.map(col => (
                    <button
                      key={col.id}
                      disabled={lead.status === col.id}
                      onClick={() => {
                        onUpdateStatus(col.id);
                        setShowStatusMenu(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-xs font-semibold flex items-center gap-2 hover:bg-slate-50 transition-colors ${lead.status === col.id ? 'opacity-30 cursor-not-allowed' : 'text-slate-700'}`}
                    >
                      <col.icon size={14} />
                      {col.title}
                    </button>
                  ))}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
