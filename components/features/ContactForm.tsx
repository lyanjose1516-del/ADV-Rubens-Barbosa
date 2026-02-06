import React, { useState } from 'react';
import Button from '../ui/Button';
import { Send } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../../constants';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    interesse: 'Direito Civil',
    mensagem: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const text = `Olá! Vim do site e gostaria de um orçamento.
    
*Nome:* ${formData.nome}
*Telefone:* ${formData.telefone}
*Interesse:* ${formData.interesse}
*Mensagem:* ${formData.mensagem}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
      <h3 className="text-2xl font-serif font-bold text-brand-black mb-6">Solicite um Orçamento</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
          <input 
            required
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            type="text" 
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all"
            placeholder="Seu nome"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp</label>
          <input 
            required
            name="telefone"
            value={formData.telefone}
            onChange={handleChange}
            type="tel" 
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all"
            placeholder="(00) 00000-0000"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Área de Interesse</label>
          <select 
            name="interesse"
            value={formData.interesse}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all bg-white"
          >
            <option>Direito Civil</option>
            <option>Direito Criminal</option>
            <option>Execução de Pena</option>
            <option>Direito Trabalhista</option>
            <option>Direito de Família</option>
            <option>Direito Previdenciário</option>
            <option>Direito Bancário</option>
            <option>Empresarial</option>
            <option>Outros</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Mensagem (Opcional)</label>
          <textarea 
            name="mensagem"
            value={formData.mensagem}
            onChange={handleChange}
            rows={3} 
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all resize-none"
            placeholder="Descreva brevemente seu caso..."
          ></textarea>
        </div>

        <Button type="submit" fullWidth variant="primary" className="mt-4">
          <span className="flex items-center gap-2">
            Agendar uma reunião <Send size={18} />
          </span>
        </Button>
        
        <p className="text-xs text-center text-gray-500 mt-4">
          Seus dados estão protegidos. Ao enviar, você concorda com nossa Política de Privacidade.
        </p>
      </div>
    </form>
  );
};

export default ContactForm;