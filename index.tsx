import React, { useState, useEffect, useRef } from 'react';
import ReactDOM from 'react-dom/client';
import { GoogleGenAI } from "@google/genai";
import jsPDF from 'jspdf';
import 'jspdf-autotable';


// --- ÍCONES SVG ---
const icons = {
    briefcase: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>,
    users: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>,
    mapPin: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-12a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>,
    checkCircle: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>,
    fileText: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>,
    clock: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>,
    settings: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>,
    bell: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>,
    logOut: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>,
    home: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>,
    send: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>,
    user: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>,
    camera: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>,
    sparkles: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.9 5.8-5.8 1.9 5.8 1.9 1.9 5.8 1.9-5.8 5.8-1.9-5.8-1.9Z"></path></svg>,
    filePlus: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="12" y1="18" x2="12" y2="12"></line><line x1="9" y1="15" x2="15" y2="15"></line></svg>,
    x: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>,
    messageCircle: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>,
};


// --- DADOS MOCK ---
const initialCompanyData = {
    name: "Tecnologia Ponto Certo",
    cnpj: "12.345.678/0001-99",
    address: "Rua da Inovação, 123, São Paulo, SP",
    logo: "https://via.placeholder.com/150/002F6C/FFFFFF?text=Logo",
};

const initialLocations = [
    { id: 1, name: 'Escritório Principal', address: 'Rua da Inovação, 123, São Paulo, SP', cep: '01311-000', lat: -23.5505, lng: -46.6333 },
    { id: 2, name: 'Filial Rio', address: 'Av. Rio Branco, 1, Rio de Janeiro, RJ', cep: '20090-003', lat: -22.9068, lng: -43.1729 },
];
const initialRoles = ['Desenvolvedor Frontend', 'Gerente de Projetos', 'Designer UX'];

const initialEmployees = [
    { id: 1, name: 'Ana Silva', cpf: '111.111.111-11', dob: '1990-01-01', role: 'Desenvolvedor Frontend', locationId: 1, jornada: 'Diurno', tipoHorario: 'Comercial', shift: '09:00 - 18:00', status: 'ativo', photoUrl: 'https://i.pravatar.cc/150?u=1' },
    { id: 2, name: 'Carlos Souza', cpf: '222.222.222-22', dob: '1985-05-15', role: 'Gerente de Projetos', locationId: 1, jornada: 'Diurno', tipoHorario: 'Comercial', shift: '09:00 - 18:00', status: 'ativo', photoUrl: 'https://i.pravatar.cc/150?u=2' },
    { id: 3, name: 'Mariana Costa', cpf: '333.333.333-33', dob: '1995-11-30', role: 'Designer UX', locationId: 2, jornada: 'Noturno', tipoHorario: 'Plantão', shift: '22:00 - 06:00', status: 'inativo', photoUrl: 'https://i.pravatar.cc/150?u=3' },
];

const initialPunches = [
    { id: 1, employeeId: 1, timestamp: new Date(new Date().setHours(8, 58, 0, 0)).toISOString(), type: 'Entrada', location: 'Rua da Inovação, 123', lat: -23.5505, lng: -46.6333, photo: 'https://i.pravatar.cc/150?u=1', status: 'approved' },
    { id: 2, employeeId: 1, timestamp: new Date(new Date().setHours(12, 5, 0, 0)).toISOString(), type: 'Saída Almoço', location: 'Rua da Inovação, 123', lat: -23.5505, lng: -46.6333, photo: 'https://i.pravatar.cc/150?u=1', status: 'approved' },
    { id: 3, employeeId: 2, timestamp: new Date(new Date().setHours(9, 30, 0, 0)).toISOString(), type: 'Entrada', location: 'Localização Inválida', lat: -23.561, lng: -46.68, photo: 'https://i.pravatar.cc/150?u=2', status: 'pending_location' },
    { id: 4, employeeId: 1, timestamp: new Date(new Date().setHours(13, 2, 0, 0)).toISOString(), type: 'Retorno Almoço', location: 'Rua da Inovação, 123', lat: -23.5505, lng: -46.6333, photo: 'https://i.pravatar.cc/150?u=1', status: 'approved' },
    { id: 5, employeeId: 2, timestamp: new Date(new Date().setHours(8, 45, 0, 0)).toISOString(), type: 'Entrada', location: 'Rua da Inovação, 123', lat: -23.5505, lng: -46.6333, photo: 'https://i.pravatar.cc/150?u=2', status: 'pending_time' },
];

const initialCertificates = [
    { id: 1, employeeId: 2, date: new Date().toISOString(), documentUrl: '#', status: 'pending' },
    { id: 2, employeeId: 3, date: new Date(Date.now() - 86400000 * 2).toISOString(), documentUrl: '#', status: 'approved' },
];

// --- HOOKS e HELPERS ---
const useToast = () => {
    const [toast, setToast] = useState(null);
    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };
    return { toast, showToast };
};

// Gemini AI Helper
let ai;
async function getAIResponse(prompt, context = "") {
    try {
        if (!ai) {
             ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        }
        const fullPrompt = `${context}\n\nCom base no contexto acima e em seu conhecimento geral (incluindo legislação trabalhista brasileira), responda à seguinte pergunta do usuário de forma clara e objetiva: "${prompt}"`;
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: fullPrompt,
        });
        return response.text;
    } catch (error) {
        console.error("Erro na API Gemini:", error);
        return "Desculpe, não foi possível processar a solicitação de IA no momento.";
    }
}

// --- COMPONENTES ---

const componentStyles: { [key:string]: React.CSSProperties } = {
    pageContainer: { padding: '1.5rem', backgroundColor: 'var(--white)', borderRadius: '8px', boxShadow: 'var(--shadow)' },
    pageHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
    pageTitle: { fontSize: '1.5rem', fontWeight: 'bold' },
    button: { padding: '0.6rem 1.2rem', border: 'none', borderRadius: '6px', fontSize: '0.9rem', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s ease', display: 'flex', alignItems: 'center', gap: '0.5rem' },
    primaryButton: { backgroundColor: 'var(--primary-color)', color: 'var(--white)' },
    table: { width: '100%', borderCollapse: 'collapse' },
    th: { textAlign: 'left', padding: '0.8rem 1rem', borderBottom: '2px solid var(--border-color)', backgroundColor: '#F8F9FA' },
    td: { padding: '0.8rem 1rem', borderBottom: '1px solid var(--border-color)' },
    actionButtons: { display: 'flex', gap: '0.5rem' },
    modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 },
    modalContent: { backgroundColor: 'var(--white)', padding: '2rem', borderRadius: '8px', width: '90%', maxWidth: '600px', position: 'relative', maxHeight: '90vh', overflowY: 'auto' },
    modalCloseButton: { position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' },
    form: { display: 'flex', flexDirection: 'column', gap: '1rem' },
    input: { padding: '0.8rem 1rem', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '1rem' },
    label: { fontWeight: '600', marginBottom: '-0.5rem' },
};

const Modal = ({ onClose, children }) => {
    return (
        <div style={componentStyles.modalOverlay} onClick={onClose}>
            <div style={componentStyles.modalContent} onClick={e => e.stopPropagation()}>
                <button style={componentStyles.modalCloseButton} onClick={onClose}>&times;</button>
                {children}
            </div>
        </div>
    );
};

const ModalForm = ({ content, onClose, onSave, allRoles, onAddRole, locations, companyData }) => {
    const { type, data } = content;
    const [formData, setFormData] = useState(data || {});
    const [newRole, setNewRole] = useState('');

    useEffect(() => { setFormData(data || {}); }, [data]);
    
    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'locationId') {
            const numValue = parseInt(value, 10);
            // Fix for line 186: Use undefined for non-numeric values to avoid type mismatch.
            setFormData(prev => ({ ...prev, [name]: isNaN(numValue) ? undefined : numValue }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleCpfChange = (e) => {
        let value = e.target.value.replace(/\D/g, '');
        value = value.replace(/(\d{3})(\d)/, '$1.$2');
        value = value.replace(/(\d{3})(\d)/, '$1.$2');
        value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
        if (value.length > 14) value = value.slice(0, 14);
        setFormData(prev => ({ ...prev, cpf: value }));
    };

    const handleCepLookup = async (e) => {
        const cep = e.target.value.replace(/\D/g, '');
        if (cep.length === 8) {
            try {
                const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
                const addressData = await response.json();
                if (!addressData.erro && addressData.ibge) {
                    setFormData(prev => ({
                        ...prev,
                        address: `${addressData.logradouro}, ${addressData.bairro}, ${addressData.localidade} - ${addressData.uf}`,
                        lat: parseFloat(addressData.ibge.slice(0, 2)) * -1,
                        lng: parseFloat(addressData.ibge.slice(2, 4)) * -1,
                    }));
                }
            } catch (error) { console.error("Erro ao buscar CEP:", error); }
        }
    };
    
    const handleAddRoleClick = () => {
        if (newRole.trim() && !allRoles.includes(newRole.trim())) {
            onAddRole(newRole.trim());
            setFormData(prev => ({...prev, role: newRole.trim()}));
            setNewRole('');
        }
    };

    const handleSubmit = (e) => { e.preventDefault(); onSave(formData); };
    
    const renderForm = () => {
        switch (type) {
            case 'employee':
                return <>
                    <h2>{data ? 'Editar' : 'Adicionar'} Funcionário</h2>
                    <label style={componentStyles.label}>Nome Completo</label>
                    <input name="name" value={formData.name || ''} onChange={handleChange} style={componentStyles.input} />
                    <label style={componentStyles.label}>CPF</label>
                    <input name="cpf" value={formData.cpf || ''} onChange={handleCpfChange} style={componentStyles.input} maxLength="14"/>
                    <label style={componentStyles.label}>Cargo</label>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <select name="role" value={formData.role || ''} onChange={handleChange} style={{ ...componentStyles.input, flex: 1 }}>
                             <option value="">Selecione um cargo</option>
                            {allRoles.map(r => <option key={r} value={r}>{r}</option>)}
                        </select>
                    </div>
                     <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                         <input placeholder="Ou adicione um novo cargo" value={newRole} onChange={e => setNewRole(e.target.value)} style={{ ...componentStyles.input, flex: 1 }} />
                         <button type="button" onClick={handleAddRoleClick} style={{...componentStyles.button, ...componentStyles.primaryButton}}>+</button>
                    </div>
                    <label style={componentStyles.label}>Local de Trabalho</label>
                    <select name="locationId" value={formData.locationId || ''} onChange={handleChange} style={componentStyles.input}>
                        <option value="">Selecione um local</option>
                        {locations.map(loc => <option key={loc.id} value={loc.id}>{loc.name}</option>)}
                    </select>
                     <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
                        <div>
                            <label style={componentStyles.label}>Jornada</label>
                            <select name="jornada" value={formData.jornada || ''} onChange={handleChange} style={componentStyles.input}>
                                <option value="">Selecione</option>
                                <option value="Diurno">Diurno</option>
                                <option value="Noturno">Noturno</option>
                            </select>
                        </div>
                        <div>
                             <label style={componentStyles.label}>Tipo de Horário</label>
                            <select name="tipoHorario" value={formData.tipoHorario || ''} onChange={handleChange} style={componentStyles.input}>
                                <option value="">Selecione</option>
                                <option value="Comercial">Comercial</option>
                                <option value="Plantão">Plantão</option>
                            </select>
                        </div>
                    </div>
                </>;
            case 'location':
                return <>
                    <h2>{data ? 'Editar' : 'Adicionar'} Local</h2>
                    <label style={componentStyles.label}>Nome do Local</label>
                    <input name="name" value={formData.name || ''} onChange={handleChange} style={componentStyles.input} />
                    <label style={componentStyles.label}>CEP</label>
                    <input name="cep" defaultValue={formData.cep || ''} onBlur={handleCepLookup} style={componentStyles.input} maxLength="9" placeholder="00000-000"/>
                    <label style={componentStyles.label}>Endereço (preenchido automaticamente)</label>
                    <input name="address" value={formData.address || ''} onChange={handleChange} style={componentStyles.input} readOnly />
                </>;
            case 'company':
                return <>
                    <h2>Editar Dados da Empresa</h2>
                    <label style={componentStyles.label}>Nome da Empresa</label>
                    <input name="name" value={formData.name || ''} onChange={handleChange} style={componentStyles.input} />
                    <label style={componentStyles.label}>CNPJ</label>
                    <input name="cnpj" value={formData.cnpj || ''} onChange={handleChange} style={componentStyles.input} />
                    <label style={componentStyles.label}>Endereço</label>
                    <input name="address" value={formData.address || ''} onChange={handleChange} style={componentStyles.input} />
                </>;
            case 'viewTimesheet':
                 const employee = content.data.employee;
                 const punches = content.data.punches;
                 const location = locations.find(l => l.id === employee.locationId);
                 
                return <>
                    <div style={{textAlign: 'center', marginBottom: '1.5rem'}}>
                        <img src={companyData.logo} alt="Logo" style={{width: '100px', marginBottom: '0.5rem'}}/>
                        <h2 style={{fontSize: '1.2rem', margin: 0}}>{companyData.name}</h2>
                        <p style={{fontSize: '0.9rem', margin: 0}}>{companyData.cnpj}</p>
                         <p style={{fontSize: '0.9rem', margin: 0}}>{companyData.address}</p>
                    </div>
                    <div style={{marginBottom: '1.5rem'}}>
                         <h3 style={{borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem'}}>Dados do Funcionário</h3>
                         <p><strong>Nome:</strong> {employee.name}</p>
                         <p><strong>CPF:</strong> {employee.cpf}</p>
                         <p><strong>Cargo:</strong> {employee.role}</p>
                         <p><strong>Local:</strong> {location?.name}</p>
                    </div>
                     <h3 style={{borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', marginBottom: '1rem'}}>Registros de Ponto - {content.data.monthYear}</h3>
                     <table style={{...componentStyles.table, fontSize: '0.8rem'}}>
                         <thead>
                            <tr>
                                <th style={componentStyles.th}>Data</th>
                                <th style={componentStyles.th}>Entrada</th>
                                <th style={componentStyles.th}>Saída Int.</th>
                                <th style={componentStyles.th}>Ret. Int.</th>
                                <th style={componentStyles.th}>Saída</th>
                                <th style={componentStyles.th}>Total Dia</th>
                            </tr>
                        </thead>
                         <tbody>
                            {/* Lógica de agrupamento de batidas por dia seria implementada aqui */}
                            <tr>
                                 <td style={componentStyles.td}>{new Date().toLocaleDateString('pt-BR')}</td>
                                 <td style={componentStyles.td}>08:58</td>
                                 <td style={componentStyles.td}>12:05</td>
                                 <td style={componentStyles.td}>13:02</td>
                                 <td style={componentStyles.td}>18:01</td>
                                 <td style={componentStyles.td}>8h 06m</td>
                            </tr>
                        </tbody>
                     </table>
                     <div style={{marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-around', fontSize: '0.9rem', textAlign: 'center'}}>
                         <div>
                             <p>_________________________</p>
                             <p>{employee.name}</p>
                         </div>
                         <div>
                            <p>_________________________</p>
                             <p>{companyData.name}</p>
                         </div>
                     </div>
                </>;
            default: return null;
        }
    };

    return (
        <form onSubmit={handleSubmit} style={componentStyles.form}>
            {renderForm()}
            {type !== 'viewTimesheet' && (
            <div style={{...componentStyles.actionButtons, marginTop: '1rem', justifyContent: 'flex-end'}}>
                <button type="button" onClick={onClose} style={{...componentStyles.button, backgroundColor: 'var(--light-font-color)', color: 'var(--white)'}}>Cancelar</button>
                <button type="submit" style={{...componentStyles.button, ...componentStyles.primaryButton}}>Salvar</button>
            </div>
            )}
        </form>
    );
};


const LandingPage = ({ setView, setUserRole }) => {
    const handleRoleSelection = (role) => {
        setUserRole(role);
        setView('login');
    };

    const styles: { [key:string]: React.CSSProperties } = {
        container: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', textAlign: 'center', padding: '2rem', background: 'linear-gradient(135deg, var(--primary-dark) 0%, #0056b3 100%)', color: 'var(--white)' },
        header: { position: 'absolute', top: '2rem', width: '90%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
        logo: { fontSize: '1.5rem', fontWeight: 'bold' },
        headerButtons: { display: 'flex', gap: '1rem' },
        headerButton: { ...componentStyles.button, background: 'rgba(255,255,255,0.1)', color: 'var(--white)' },
        mainContent: { maxWidth: '700px' },
        title: { fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem', lineHeight: 1.2 },
        subtitle: { fontSize: '1.2rem', marginBottom: '2.5rem', opacity: 0.9 },
        actionButtons: { display: 'flex', gap: '1.5rem', justifyContent: 'center' },
        actionButton: { ...componentStyles.button, ...componentStyles.primaryButton, padding: '1rem 2rem', fontSize: '1.1rem' },
        footer: { position: 'absolute', bottom: '1rem', fontSize: '0.8rem', opacity: 0.7 }
    };

    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <div style={styles.logo}>Ponto Certo</div>
                <div style={styles.headerButtons}>
                    <button onClick={() => handleRoleSelection('employee')} style={styles.headerButton}>Acesso do Funcionário</button>
                    <button onClick={() => handleRoleSelection('admin')} style={styles.headerButton}>Acesso do Gestor</button>
                </div>
            </header>
            <main style={styles.mainContent}>
                <h1 style={styles.title}>Controle de Ponto Inteligente com Reconhecimento Facial</h1>
                <p style={styles.subtitle}>Automatize registros, valide presenças e gere folhas de frequência com um clique.</p>
                <div style={styles.actionButtons}>
                    <button onClick={() => handleRoleSelection('admin')} style={styles.actionButton}>🧑‍💼 Acesso do Gestor</button>
                    <button onClick={() => handleRoleSelection('employee')} style={styles.actionButton}>👷 Acesso do Funcionário</button>
                </div>
            </main>
            <footer style={styles.footer}>
                © {new Date().getFullYear()} Ponto Certo. Todos os direitos reservados.
            </footer>
        </div>
    );
};

const LoginPage = ({ setView, userRole, setLoggedInUser }) => {
    const [cpf, setCpf] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        if (userRole === 'admin' && cpf === '000.000.000-00' && password === 'admin123') {
            setLoggedInUser({ role: 'admin' });
        } else if (userRole === 'employee' && cpf === '111.111.111-11' && password === '19900101') {
            setLoggedInUser({ role: 'employee', id: 1, name: 'Ana Silva' });
        } else {
            alert('CPF ou senha inválidos.');
        }
    };
    
    const handleCpfChange = (e) => {
        let value = e.target.value.replace(/\D/g, '');
        value = value.replace(/(\d{3})(\d)/, '$1.$2');
        value = value.replace(/(\d{3})(\d)/, '$1.$2');
        value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
        if (value.length > 14) value = value.slice(0, 14);
        setCpf(value);
    };

    const styles: { [key:string]: React.CSSProperties } = {
        container: { display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', backgroundColor: 'var(--secondary-color)' },
        loginBox: { width: '100%', maxWidth: '400px', padding: '3rem', backgroundColor: 'var(--white)', borderRadius: '12px', boxShadow: 'var(--shadow)' },
        title: { textAlign: 'center', marginBottom: '2rem', fontSize: '1.8rem' },
        form: { display: 'flex', flexDirection: 'column', gap: '1.5rem' },
        button: { ...componentStyles.button, ...componentStyles.primaryButton, width: '100%', justifyContent: 'center', padding: '1rem' }
    };
    
    return (
        <div style={styles.container}>
            <div style={styles.loginBox}>
                <h2 style={styles.title}>Login do {userRole === 'admin' ? 'Gestor' : 'Funcionário'}</h2>
                <form onSubmit={handleLogin} style={styles.form}>
                    <input type="text" placeholder="CPF" value={cpf} onChange={handleCpfChange} style={componentStyles.input} maxLength="14"/>
                    <input type="password" placeholder="Senha" value={password} onChange={e => setPassword(e.target.value)} style={componentStyles.input} />
                    <button type="submit" style={styles.button}>Entrar</button>
                    <button type="button" onClick={() => setView('landing')} style={{ ...componentStyles.button, background: 'none', color: 'var(--light-font-color)', width: '100%', justifyContent: 'center' }}>
                        Voltar
                    </button>
                </form>
            </div>
        </div>
    );
};

const EmployeeDashboard = ({ loggedInUser, setView, setLoggedInUser, showToast }) => {
    const [activeTab, setActiveTab] = useState('Início');

    const handleLogout = () => {
        setLoggedInUser(null);
        setView('landing');
    };
    
    const renderContent = () => {
        // Mock data for employee
        const employeeData = initialEmployees.find(e => e.id === loggedInUser.id);
        const employeePunches = initialPunches.filter(p => p.employeeId === loggedInUser.id);
        
        switch(activeTab) {
            case 'Início':
                return <div>
                    <h2>Olá, {loggedInUser.name}!</h2>
                    <p>Status do dia: Trabalhando</p>
                    <button onClick={() => showToast('Ponto registrado com sucesso!')} style={{...componentStyles.button, ...componentStyles.primaryButton, width: '100%', padding: '1rem', marginTop: '2rem', fontSize: '1.2rem'}}>
                        {icons.camera} Registrar Ponto
                    </button>
                </div>;
            case 'Minha Folha':
                return <div><h2>Minha Folha de Frequência</h2><p>Detalhes da folha apareceriam aqui.</p></div>;
            case 'Solicitações':
                return <div><h2>Minhas Solicitações</h2><p>Histórico de solicitações de ajuste.</p></div>;
            case 'Perfil':
                return <div><h2>Meu Perfil</h2><p>Nome: {employeeData.name}</p><p>Cargo: {employeeData.role}</p><button onClick={handleLogout} style={{...componentStyles.button, backgroundColor: 'var(--danger-color)', color: 'var(--white)', marginTop: '2rem'}}>Sair</button></div>;
            default:
                return <div>Início</div>
        }
    };
    
    const tabs = [
        { name: 'Início', icon: icons.home },
        { name: 'Minha Folha', icon: icons.fileText },
        { name: 'Solicitações', icon: icons.send },
        { name: 'Perfil', icon: icons.user }
    ];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', maxWidth: '480px', margin: '0 auto', backgroundColor: 'var(--white)', boxShadow: 'var(--shadow)'}}>
            <main style={{ flex: 1, padding: '2rem' }}>
                {renderContent()}
            </main>
            <nav style={{ display: 'flex', borderTop: '1px solid var(--border-color)' }}>
                {tabs.map(tab => (
                    <button key={tab.name} onClick={() => setActiveTab(tab.name)} style={{ flex: 1, padding: '1rem', border: 'none', background: activeTab === tab.name ? 'var(--secondary-color)' : 'transparent', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem', color: activeTab === tab.name ? 'var(--primary-color)' : 'var(--light-font-color)', fontWeight: activeTab === tab.name ? 'bold' : 'normal' }}>
                        {tab.icon}
                        <span>{tab.name}</span>
                    </button>
                ))}
            </nav>
        </div>
    );
};

const AdminDashboard = ({ setView, setLoggedInUser, showToast }) => {
    const [activePage, setActivePage] = useState('Dashboard');
    const [companyData, setCompanyData] = useState(initialCompanyData);
    const [locations, setLocations] = useState(initialLocations);
    const [employees, setEmployees] = useState(initialEmployees);
    const [punches, setPunches] = useState(initialPunches);
    const [roles, setRoles] = useState(initialRoles);
    const [certificates, setCertificates] = useState(initialCertificates);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalContent, setModalContent] = useState(null);

    const openModal = (type, data = null) => {
        setModalContent({ type, data });
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setModalContent(null);
    };

    const handleSave = (data) => {
        const { type } = modalContent;
        if (type === 'employee') {
            if (data.id) {
                setEmployees(employees.map(e => e.id === data.id ? data : e));
                showToast('Funcionário atualizado com sucesso!');
            } else {
                setEmployees([...employees, { ...data, id: Date.now(), status: 'ativo' }]);
                showToast('Funcionário cadastrado com sucesso!');
            }
        } else if (type === 'location') {
             if (data.id) {
                setLocations(locations.map(l => l.id === data.id ? data : l));
                showToast('Local atualizado com sucesso!');
            } else {
                setLocations([...locations, { ...data, id: Date.now() }]);
                showToast('Local adicionado com sucesso!');
            }
        } else if (type === 'company') {
            setCompanyData(data);
            showToast('Dados da empresa atualizados.');
        }
        closeModal();
    };
    
    const handleAddRole = (newRole) => {
        setRoles([...roles, newRole]);
        showToast('Novo cargo adicionado!');
    };
    
    const toggleEmployeeStatus = (id) => {
        setEmployees(employees.map(e => e.id === id ? {...e, status: e.status === 'ativo' ? 'inativo' : 'ativo'} : e));
        showToast('Status do funcionário alterado.');
    };

    const handleDeleteLocation = (id) => {
        if (window.confirm('Tem certeza que deseja excluir este local?')) {
            setLocations(locations.filter(l => l.id !== id));
            showToast('Local excluído.', 'danger');
        }
    };
    
    const handlePunchReview = (punchId, newStatus) => {
        setPunches(punches.map(p => p.id === punchId ? {...p, status: newStatus} : p));
        showToast(`Batida ${newStatus === 'approved' ? 'aprovada' : 'rejeitada'}.`);
    };

    const handleCertificateReview = (certId, newStatus) => {
        setCertificates(certificates.map(c => c.id === certId ? {...c, status: newStatus} : c));
        showToast(`Atestado ${newStatus === 'approved' ? 'aprovado' : 'rejeitado'}.`);
    };

    const generatePdf = (employee) => {
         const doc = new jsPDF();
         const location = locations.find(l => l.id === employee.locationId);
         
         doc.setFontSize(18);
         doc.text(companyData.name, 14, 22);
         doc.setFontSize(11);
         doc.text(companyData.address, 14, 30);
         doc.text(`CNPJ: ${companyData.cnpj}`, 14, 36);

         doc.setFontSize(14);
         doc.text(`Folha de Frequência - ${new Date().toLocaleString('default', { month: 'long', year: 'numeric' })}`, 14, 50);
         
         doc.autoTable({
            startY: 55,
            head: [['Funcionário', 'CPF', 'Cargo', 'Local']],
            body: [[employee.name, employee.cpf, employee.role, location.name]],
            theme: 'striped',
         });
         
        const employeePunches = punches.filter(p => p.employeeId === employee.id);
        const bodyData = employeePunches.map(p => [
            new Date(p.timestamp).toLocaleDateString('pt-BR'),
            p.type === 'Entrada' ? new Date(p.timestamp).toLocaleTimeString('pt-BR') : '',
            p.type === 'Saída Almoço' ? new Date(p.timestamp).toLocaleTimeString('pt-BR') : '',
            p.type === 'Retorno Almoço' ? new Date(p.timestamp).toLocaleTimeString('pt-BR') : '',
            p.type === 'Saída' ? new Date(p.timestamp).toLocaleTimeString('pt-BR') : '',
            p.location
        ]);

         doc.autoTable({
            startY: doc.lastAutoTable.finalY + 10,
            head: [['Data', 'Entrada', 'Saída Int.', 'Ret. Int.', 'Saída', 'Localização']],
            body: bodyData, // Agrupar por dia em uma implementação real
            theme: 'grid',
         });
         
         const finalY = doc.lastAutoTable.finalY;
         doc.text('_________________________', 30, finalY + 30);
         doc.text(employee.name, 45, finalY + 37);
         doc.text('_________________________', 120, finalY + 30);
         doc.text(companyData.name, 135, finalY + 37);


         doc.save(`folha_${employee.name.replace(' ','_')}.pdf`);
    };

    const renderPage = () => {
        switch (activePage) {
            case 'Funcionários': return <EmployeeManagement employees={employees} onEdit={(emp) => openModal('employee', emp)} onStatusToggle={toggleEmployeeStatus} onAdd={() => openModal('employee')} />;
            case 'Locais de Trabalho': return <LocationManagement locations={locations} onAdd={() => openModal('location')} onEdit={(loc) => openModal('location', loc)} onDelete={handleDeleteLocation} />;
            case 'Análise de Batidas': return <PunchAnalysis punches={punches} employees={employees} onReview={handlePunchReview} locations={locations} />;
            case 'Validação de Atestados': return <CertificateValidation certificates={certificates} employees={employees} onReview={handleCertificateReview} />;
            case 'Folhas de Frequência': return <TimesheetManagement employees={employees} punches={punches} locations={locations} onGeneratePdf={generatePdf} onViewSheet={(data) => openModal('viewTimesheet', data)} />;
            case 'Banco de Horas': return <TimeBankDashboard employees={employees} punches={punches} />;
            case 'Configurações': return <Settings companyData={companyData} onEdit={() => openModal('company', companyData)} />;
            case 'Dashboard': default: return <DashboardHome employees={employees} locations={locations} punches={punches} certificates={certificates} />;
        }
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            <Sidebar activePage={activePage} setActivePage={setActivePage} setView={setView} setLoggedInUser={setLoggedInUser} />
            <main style={{ flex: 1, padding: '2rem', backgroundColor: '#F5F6F8' }}>
                <AdminHeader notifications={[{id: 1, text: 'Nova batida pendente'}, {id: 2, text: 'Atestado recebido'}]} activePage={activePage}/>
                {renderPage()}
            </main>
            {isModalOpen && <Modal onClose={closeModal}>
                <ModalForm 
                    content={modalContent} 
                    onClose={closeModal} 
                    onSave={handleSave}
                    allRoles={roles}
                    onAddRole={handleAddRole}
                    locations={locations}
                    companyData={companyData}
                />
            </Modal>}
        </div>
    );
};

const Sidebar = ({ activePage, setActivePage, setView, setLoggedInUser }) => {
    const menuItems = [
        { name: 'Dashboard', icon: icons.briefcase },
        { name: 'Funcionários', icon: icons.users },
        { name: 'Locais de Trabalho', icon: icons.mapPin },
        { name: 'Análise de Batidas', icon: icons.checkCircle },
        { name: 'Validação de Atestados', icon: icons.filePlus },
        { name: 'Folhas de Frequência', icon: icons.fileText },
        { name: 'Banco de Horas', icon: icons.clock },
        { name: 'Configurações', icon: icons.settings },
    ];
    const handleLogout = () => { setLoggedInUser(null); setView('landing'); };
    return (
        <nav style={{ width: '250px', backgroundColor: 'var(--primary-dark)', color: 'var(--white)', padding: '2rem 0', display: 'flex', flexDirection: 'column' }}>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', padding: '0 2rem', marginBottom: '2rem' }}>Ponto Certo</h1>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, flex: 1 }}>
                {menuItems.map(item => (
                    <li key={item.name} onClick={() => setActivePage(item.name)} style={{ padding: '1rem 2rem', cursor: 'pointer', backgroundColor: activePage === item.name ? 'var(--primary-color)' : 'transparent', borderLeft: activePage === item.name ? '4px solid var(--white)' : '4px solid transparent', display: 'flex', alignItems: 'center', gap: '1rem', transition: 'all 0.2s ease-in-out', fontWeight: activePage === item.name ? 'bold' : 'normal', }}>
                        {item.icon}<span>{item.name}</span>
                    </li>
                ))}
            </ul>
            <div onClick={handleLogout} style={{ padding: '1rem 2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                {icons.logOut}<span>Sair</span>
            </div>
        </nav>
    );
};

const AdminHeader = ({notifications, activePage}) => { 
    const [dropdownOpen, setDropdownOpen] = useState(false);
    return (
        <header style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem'}}>
            <h2 style={{fontSize: '1.8rem', fontWeight: 'bold'}}>{activePage}</h2>
            <div style={{position: 'relative'}}>
                <button onClick={() => setDropdownOpen(!dropdownOpen)} style={{background: 'none', border: 'none', cursor: 'pointer', position: 'relative'}}>
                    {icons.bell}
                    {notifications.length > 0 && <span style={{position: 'absolute', top: '-5px', right: '-5px', background: 'var(--danger-color)', color: 'white', borderRadius: '50%', width: '18px', height: '18px', fontSize: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{notifications.length}</span>}
                </button>
                {dropdownOpen && (
                    <div style={{position: 'absolute', right: 0, top: '100%', backgroundColor: 'var(--white)', borderRadius: '8px', boxShadow: 'var(--shadow)', width: '300px', zIndex: 10}}>
                        <div style={{padding: '1rem', borderBottom: '1px solid var(--border-color)', fontWeight: 'bold'}}>Notificações</div>
                        <ul style={{listStyle: 'none', margin: 0, padding: 0}}>
                            {notifications.map(n => <li key={n.id} style={{padding: '1rem', borderBottom: '1px solid var(--border-color)'}}>{n.text}</li>)}
                        </ul>
                    </div>
                )}
            </div>
        </header>
    ); 
};

const DashboardHome = ({ employees, locations, punches, certificates }) => {
    const barCanvasRef = useRef(null);
    const doughnutCanvasRef = useRef(null);

    useEffect(() => {
        if (barCanvasRef.current && (window as any).Chart) {
             const barCtx = barCanvasRef.current.getContext('2d');
             const hoursByLocation = punches.reduce((acc, punch) => {
                 const employee = employees.find(e => e.id === punch.employeeId);
                 const locationName = locations.find(l => l.id === employee?.locationId)?.name || 'Desconhecido';
                 if (!acc[locationName]) { acc[locationName] = 0; }
                 acc[locationName]++; return acc;
             }, {});
             
             const barChart = new (window as any).Chart(barCtx, {
                 type: 'bar', data: { labels: Object.keys(hoursByLocation), datasets: [{ label: 'Batidas por Local', data: Object.values(hoursByLocation), backgroundColor: 'rgba(0, 140, 255, 0.6)' }] },
                 options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
             });
             
             return () => barChart.destroy();
        }
    }, [punches, locations, employees]);

    useEffect(() => {
        if (doughnutCanvasRef.current && (window as any).Chart) {
            const doughnutCtx = doughnutCanvasRef.current.getContext('2d');
            const statusCounts = punches.reduce((acc, p) => {
                const statusLabel = p.status.startsWith('pending') ? 'Pendente' : 'Aprovada';
                acc[statusLabel] = (acc[statusLabel] || 0) + 1;
                return acc;
            }, {});

            const doughnutChart = new (window as any).Chart(doughnutCtx, {
                type: 'doughnut',
                data: { labels: Object.keys(statusCounts), datasets: [{ data: Object.values(statusCounts), backgroundColor: ['#36b37e', '#ffab00', '#de350b'] }] },
                options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
            });

            return () => doughnutChart.destroy();
        }
    }, [punches]);


    const presentToday = new Set(punches.filter(p => new Date(p.timestamp).toDateString() === new Date().toDateString()).map(p => p.employeeId)).size;
    const cards = [
        { title: 'Funcionários Ativos', value: employees.filter(e => e.status === 'ativo').length, icon: icons.users },
        { title: 'Presentes Hoje', value: presentToday, icon: icons.checkCircle },
        { title: 'Atestados Pendentes', value: certificates.filter(c => c.status === 'pending').length, icon: icons.filePlus },
        { title: 'Batidas Pendentes', value: punches.filter(p => p.status.startsWith('pending')).length, icon: icons.clock },
    ];
    
    return (
         <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                {cards.map((card, index) => (
                    <div key={index} style={{ backgroundColor: 'var(--white)', padding: '1.5rem', borderRadius: '8px', boxShadow: 'var(--shadow)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ backgroundColor: 'var(--primary-light)', padding: '1rem', borderRadius: '50%', color: 'var(--primary-color)', display: 'flex' }}>{card.icon}</div>
                        <div>
                            <p style={{ color: 'var(--light-font-color)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>{card.title}</p>
                            <p style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>{card.value}</p>
                        </div>
                    </div>
                ))}
            </div>
             <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
                 <div style={{ backgroundColor: 'var(--white)', padding: '1.5rem', borderRadius: '8px', boxShadow: 'var(--shadow)', height: '400px' }}>
                    <h3 style={{marginBottom: '1rem'}}>Batidas por Local</h3>
                    <canvas ref={barCanvasRef}></canvas>
                </div>
                 <div style={{ backgroundColor: 'var(--white)', padding: '1.5rem', borderRadius: '8px', boxShadow: 'var(--shadow)', height: '400px' }}>
                     <h3 style={{marginBottom: '1rem'}}>Status das Batidas</h3>
                     <canvas ref={doughnutCanvasRef}></canvas>
                 </div>
             </div>
        </div>
    );
};

const EmployeeManagement = ({ employees, onEdit, onStatusToggle, onAdd }) => (
    <div style={componentStyles.pageContainer}>
        <div style={componentStyles.pageHeader}>
            <h2 style={componentStyles.pageTitle}>Gerenciamento de Funcionários</h2>
            <button onClick={onAdd} style={{...componentStyles.button, ...componentStyles.primaryButton}}>Adicionar Funcionário</button>
        </div>
        <table style={componentStyles.table}>
            <thead><tr><th style={componentStyles.th}>Nome</th><th style={componentStyles.th}>CPF</th><th style={componentStyles.th}>Cargo</th><th style={componentStyles.th}>Status</th><th style={componentStyles.th}>Ações</th></tr></thead>
            <tbody>
                {employees.map(emp => (
                    <tr key={emp.id}>
                        <td style={componentStyles.td}>{emp.name}</td>
                        <td style={componentStyles.td}>{emp.cpf}</td>
                        <td style={componentStyles.td}>{emp.role}</td>
                        <td style={componentStyles.td}>
                            <button onClick={() => onStatusToggle(emp.id)} style={{...componentStyles.button, backgroundColor: emp.status === 'ativo' ? 'var(--success-color)' : 'var(--danger-color)', color: 'white', padding: '0.3rem 0.8rem'}}>{emp.status}</button>
                        </td>
                        <td style={componentStyles.td}>
                            <div style={componentStyles.actionButtons}>
                                <button onClick={() => onEdit(emp)} style={{...componentStyles.button, backgroundColor: 'var(--primary-color)', color: 'white'}}>Editar</button>
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

const LocationManagement = ({ locations, onAdd, onEdit, onDelete }) => (
    <div style={componentStyles.pageContainer}>
        <div style={componentStyles.pageHeader}>
            <h2 style={componentStyles.pageTitle}>Locais de Trabalho</h2>
            <button onClick={onAdd} style={{...componentStyles.button, ...componentStyles.primaryButton}}>Adicionar Local</button>
        </div>
        <table style={componentStyles.table}>
             <thead><tr><th style={componentStyles.th}>Nome</th><th style={componentStyles.th}>Endereço</th><th style={componentStyles.th}>Ações</th></tr></thead>
            <tbody>
                {locations.map(loc => (
                    <tr key={loc.id}>
                        <td style={componentStyles.td}>{loc.name}</td>
                        <td style={componentStyles.td}>{loc.address}</td>
                        <td style={componentStyles.td}>
                            <div style={componentStyles.actionButtons}>
                                <button onClick={() => onEdit(loc)} style={{...componentStyles.button, backgroundColor: 'var(--primary-color)', color: 'white'}}>Editar</button>
                                <button onClick={() => onDelete(loc.id)} style={{...componentStyles.button, backgroundColor: 'var(--danger-color)', color: 'white'}}>Excluir</button>
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

const Settings = ({ companyData, onEdit }) => (
     <div style={componentStyles.pageContainer}>
         <div style={componentStyles.pageHeader}>
            <h2 style={componentStyles.pageTitle}>Configurações da Empresa</h2>
            <button onClick={onEdit} style={{...componentStyles.button, ...componentStyles.primaryButton}}>Editar Dados</button>
        </div>
        <div>
            <p><strong>Nome:</strong> {companyData.name}</p>
            <p><strong>CNPJ:</strong> {companyData.cnpj}</p>
            <p><strong>Endereço:</strong> {companyData.address}</p>
        </div>
    </div>
);

const PunchAnalysis = ({ punches, employees, onReview, locations }) => {
    const punchesToReview = punches.filter(p => {
        if (p.status.startsWith('approved') || p.status.startsWith('rejected')) return false;

        const employee = employees.find(e => e.id === p.employeeId);
        const location = locations.find(l => l.id === employee?.locationId);
        if (!employee || !location) return true;

        const distance = Math.sqrt(Math.pow(p.lat - location.lat, 2) + Math.pow(p.lng - location.lng, 2));
        if (distance > 0.01) { return true; }

        const punchTime = new Date(p.timestamp);
        const [startHour, startMinute] = employee.shift.split(' - ')[0].split(':').map(Number);
        const shiftStartTime = new Date(punchTime).setHours(startHour, startMinute, 0, 0);
        
        const diffMinutes = (punchTime.getTime() - shiftStartTime) / (1000 * 60);

        if (p.type === 'Entrada' && (diffMinutes < -10 || diffMinutes > 10) ) {
            return true;
        }

        return false;
    });

    const getEmployeeName = (id) => employees.find(e => e.id === id)?.name || 'Desconhecido';
    
    return (
        <div style={componentStyles.pageContainer}>
            <h2 style={componentStyles.pageTitle}>Análise de Batidas Pendentes</h2>
            {punchesToReview.length === 0 ? <p>Nenhuma batida necessitando de análise manual.</p> : (
                <table style={componentStyles.table}>
                     <thead><tr><th style={componentStyles.th}>Funcionário</th><th style={componentStyles.th}>Data/Hora</th><th style={componentStyles.th}>Motivo Pendência</th><th style={componentStyles.th}>Ações</th></tr></thead>
                    <tbody>
                        {punchesToReview.map(p => (
                             <tr key={p.id}><td style={componentStyles.td}>{getEmployeeName(p.employeeId)}</td><td style={componentStyles.td}>{new Date(p.timestamp).toLocaleString('pt-BR')}</td><td style={componentStyles.td}>{p.status === 'pending_location' ? 'Fora do Local' : 'Fora do Horário'}</td><td style={componentStyles.td}>
                                <div style={componentStyles.actionButtons}>
                                    <button onClick={() => onReview(p.id, 'approved')} style={{...componentStyles.button, backgroundColor: 'var(--success-color)', color: 'white'}}>Aprovar</button>
                                    <button onClick={() => onReview(p.id, 'rejected')} style={{...componentStyles.button, backgroundColor: 'var(--danger-color)', color: 'white'}}>Rejeitar</button>
                                </div>
                            </td></tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

const CertificateValidation = ({ certificates, employees, onReview }) => {
    const getEmployeeName = (id) => employees.find(e => e.id === id)?.name || 'Desconhecido';
    return (
        <div style={componentStyles.pageContainer}>
            <h2 style={componentStyles.pageTitle}>Validação de Atestados</h2>
            <table style={componentStyles.table}>
                <thead><tr><th style={componentStyles.th}>Funcionário</th><th style={componentStyles.th}>Data Envio</th><th style={componentStyles.th}>Status</th><th style={componentStyles.th}>Ações</th></tr></thead>
                <tbody>
                    {certificates.map(cert => (
                        <tr key={cert.id} style={{backgroundColor: cert.status === 'pending' ? '#FFFBE6' : 'transparent'}}>
                            <td style={componentStyles.td}>{getEmployeeName(cert.employeeId)}</td>
                            <td style={componentStyles.td}>{new Date(cert.date).toLocaleDateString('pt-BR')}</td>
                            <td style={componentStyles.td}>{cert.status}</td>
                            <td style={componentStyles.td}>
                                {cert.status === 'pending' ? (
                                    <div style={componentStyles.actionButtons}>
                                        <button onClick={() => onReview(cert.id, 'approved')} style={{...componentStyles.button, backgroundColor: 'var(--success-color)', color: 'white'}}>Aprovar</button>
                                        <button onClick={() => onReview(cert.id, 'rejected')} style={{...componentStyles.button, backgroundColor: 'var(--danger-color)', color: 'white'}}>Rejeitar</button>
                                    </div>
                                ) : ( <a href={cert.documentUrl} target="_blank" rel="noopener noreferrer">Ver Documento</a> )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const TimesheetManagement = ({ employees, punches, locations, onGeneratePdf, onViewSheet }) => {
    const [filteredEmployees, setFilteredEmployees] = useState(employees);

    return (
        <div style={componentStyles.pageContainer}>
            <h2 style={componentStyles.pageTitle}>Folhas de Frequência</h2>
            {/* Seção de Filtros */}
            <table style={componentStyles.table}>
                <thead><tr><th style={componentStyles.th}>Nome</th><th style={componentStyles.th}>Local</th><th style={componentStyles.th}>Jornada</th><th style={componentStyles.th}>Ações</th></tr></thead>
                <tbody>
                    {filteredEmployees.map(emp => (
                        <tr key={emp.id}>
                            <td style={componentStyles.td}>{emp.name}</td>
                            <td style={componentStyles.td}>{locations.find(l => l.id === emp.locationId)?.name}</td>
                            <td style={componentStyles.td}>{emp.jornada}</td>
                            <td style={componentStyles.td}>
                                 <div style={componentStyles.actionButtons}>
                                    <button onClick={() => onViewSheet({employee: emp, punches: punches.filter(p=>p.employeeId === emp.id), monthYear: 'Outubro/2024'})} style={componentStyles.button}>Ver Folha</button>
                                    <button onClick={() => onGeneratePdf(emp)} style={{...componentStyles.button, ...componentStyles.primaryButton}}>Exportar PDF</button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const TimeBankDashboard = ({employees, punches}) => {
    return (
        <div style={componentStyles.pageContainer}>
             <h2 style={componentStyles.pageTitle}>Banco de Horas</h2>
             <p>Dashboard informativo do banco de horas com filtros e gráficos.</p>
        </div>
    );
};

const ChatWithAI = ({ systemContext, onClose }) => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);
    
    const scrollToBottom = () => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); };
    useEffect(scrollToBottom, [messages]);
    
    const handleSend = async () => {
        if (!input.trim() || isLoading) return;
        
        const userMessage = { text: input, sender: 'user' };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);
        
        const aiResponseText = await getAIResponse(input, systemContext);
        
        const aiMessage = { text: aiResponseText, sender: 'ai' };
        setMessages(prev => [...prev, aiMessage]);
        setIsLoading(false);
    };
    
    const styles: { [key:string]: React.CSSProperties } = {
        chatContainer: { position: 'fixed', bottom: '20px', right: '20px', width: '350px', height: '500px', backgroundColor: 'var(--white)', borderRadius: '12px', boxShadow: 'var(--shadow)', display: 'flex', flexDirection: 'column', zIndex: 999},
        chatHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', backgroundColor: 'var(--primary-dark)', color: 'var(--white)', borderTopLeftRadius: '12px', borderTopRightRadius: '12px', fontWeight: 'bold' },
        chatMessages: { flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column' },
        message: { marginBottom: '1rem', padding: '0.5rem 1rem', borderRadius: '10px', maxWidth: '80%', lineHeight: 1.4 },
        userMessage: { backgroundColor: 'var(--primary-light)', alignSelf: 'flex-end', marginLeft: 'auto' },
        aiMessage: { backgroundColor: '#E9ECEF', alignSelf: 'flex-start' },
        chatInputContainer: { display: 'flex', padding: '1rem', borderTop: '1px solid var(--border-color)' },
        chatInput: { flex: 1, border: '1px solid var(--border-color)', padding: '0.5rem', borderRadius: '6px' },
        sendButton: { background: 'none', border: 'none', cursor: 'pointer', paddingLeft: '1rem', color: 'var(--primary-color)' },
    };
    
    return (
        <div style={styles.chatContainer}>
            <div style={styles.chatHeader}>
                <span>Assistente IA de RH</span>
                <button onClick={onClose} style={{background: 'none', border: 'none', color: 'white', cursor: 'pointer'}}>{icons.x}</button>
            </div>
            <div style={styles.chatMessages}>
                {messages.map((msg, index) => ( <div key={index} style={{...styles.message, ...(msg.sender === 'user' ? styles.userMessage : styles.aiMessage)}}>{msg.text}</div> ))}
                {isLoading && <div style={{...styles.message, ...styles.aiMessage}}>Digitando...</div>}
                <div ref={messagesEndRef} />
            </div>
            <div style={styles.chatInputContainer}>
                <input type="text" value={input} onChange={e => setInput(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleSend()} style={styles.chatInput} placeholder="Pergunte sobre RH..." disabled={isLoading} />
                <button onClick={handleSend} style={styles.sendButton} disabled={isLoading}>{icons.send}</button>
            </div>
        </div>
    );
};

const App = () => {
    const [view, setView] = useState('landing'); 
    const [userRole, setUserRole] = useState(null); 
    const [loggedInUser, setLoggedInUser] = useState(null);
    const { toast, showToast } = useToast();
    const [isChatOpen, setIsChatOpen] = useState(false);

    const [systemContext, setSystemContext] = useState("");
    useEffect(() => {
        if(loggedInUser?.role === 'admin') {
            const context = `Contexto do Sistema Ponto Certo:
            - Funcionários: ${JSON.stringify(initialEmployees.map(e => ({id: e.id, name: e.name, role: e.role, status: e.status})))}
            - Locais: ${JSON.stringify(initialLocations.map(l => ({id: l.id, name: l.name, address: l.address})))}
            - Batidas Recentes: ${JSON.stringify(initialPunches.slice(-5))}
            `;
            setSystemContext(context);
            setIsChatOpen(true);
        }
    }, [loggedInUser]);


    const renderView = () => {
        if (loggedInUser) {
            if (loggedInUser.role === 'admin') {
                return <AdminDashboard setView={setView} setLoggedInUser={setLoggedInUser} showToast={showToast} />;
            }
            if (loggedInUser.role === 'employee') {
                return <EmployeeDashboard loggedInUser={loggedInUser} setView={setView} setLoggedInUser={setLoggedInUser} showToast={showToast} />;
            }
        }
        switch (view) {
            case 'login': return <LoginPage setView={setView} userRole={userRole} setLoggedInUser={setLoggedInUser} />;
            case 'landing': default: return <LandingPage setView={setView} setUserRole={setUserRole} />;
        }
    };
    
    return (
        <div>
            {renderView()}
            {loggedInUser?.role === 'admin' && isChatOpen && <ChatWithAI systemContext={systemContext} onClose={() => setIsChatOpen(false)} />}
            {loggedInUser?.role === 'admin' && !isChatOpen && (
                <button onClick={() => setIsChatOpen(true)} style={{ position: 'fixed', bottom: '20px', right: '20px', width: '60px', height: '60px', borderRadius: '50%', backgroundColor: 'var(--primary-dark)', color: 'white', border: 'none', cursor: 'pointer', zIndex: 998, boxShadow: 'var(--shadow)'}}>
                    {icons.messageCircle}
                </button>
            )}
            {toast && <div style={{ position: 'fixed', top: '20px', right: '20px', padding: '1rem 1.5rem', borderRadius: '8px', color: 'white', fontWeight: 600, zIndex: 1001, backgroundColor: toast?.type === 'success' ? 'var(--success-color)' : 'var(--danger-color)' }}>{toast.message}</div>}
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
