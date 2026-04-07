import React, { useState } from 'react';

export default function SiteClick7() {
  const [aba, setAba] = useState('home');

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 uppercase italic tracking-tighter">
      <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet" />

      {/* NAVBAR */}
      <nav className="p-6 bg-black text-white sticky top-0 z-50 flex justify-between items-center border-b-2 border-green-500 shadow-2xl">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setAba('home')}>
          <div className="bg-green-500 text-black px-3 py-1 rounded font-black italic">C7</div>
          <span className="font-black text-xl tracking-tighter">CLICK 7 SYSTEMS</span>
        </div>
        <div className="hidden lg:flex gap-8 text-[10px] font-black tracking-widest">
          <button onClick={() => setAba('home')} className={aba === 'home' ? 'text-green-500' : 'text-white'}>SOLUÇÕES</button>
          <button onClick={() => setAba('parceiros')} className={aba === 'parceiros' ? 'text-green-500' : 'text-white'}>SEJA REVENDA</button>
          <button onClick={() => setAba('certificado')} className="bg-green-500 text-black px-4 py-1 rounded-full animate-pulse">RENOVAR CERTIFICADO</button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-8">
        {aba === 'home' && (
          <div className="py-20 text-center animate-in fade-in duration-700">
            <h1 className="text-6xl md:text-8xl font-black mb-8 leading-none">TECNOLOGIA PARA O <br/><span className="text-green-500 underline decoration-black">MUNDO REAL.</span></h1>
            <p className="normal-case italic text-slate-400 text-xl max-w-2xl mx-auto font-bold mb-10">Simplificando a gestão de pousadas e comércios com o suporte técnico de Everardo Andrade.</p>
            <div className="flex justify-center gap-4">
               <button onClick={() => window.open('https://wa.me/5588996000023')} className="bg-black text-white px-10 py-5 rounded-2xl font-black shadow-2xl hover:bg-green-500 hover:text-black transition-all">FALAR COM CONSULTOR</button>
            </div>
          </div>
        )}

        {aba === 'parceiros' && (
          <div className="max-w-xl mx-auto bg-black p-10 rounded-[3rem] text-white shadow-2xl border-b-8 border-green-500 mt-10">
            <h3 className="text-3xl font-black italic text-green-500 mb-6 uppercase">QUERO SER REVENDA</h3>
            <form className="space-y-4 font-bold text-xs">
              <input placeholder="SEU NOME" className="w-full p-4 bg-slate-900 border border-white/10 rounded-2xl outline-none focus:border-green-500 text-white" />
              <input placeholder="WHATSAPP" className="w-full p-4 bg-slate-900 border border-white/10 rounded-2xl outline-none focus:border-green-500 text-white" />
              <input placeholder="CNPJ/CPF" className="w-full p-4 bg-slate-900 border border-white/10 rounded-2xl outline-none focus:border-green-500 text-white" />
              <textarea placeholder="QUAIS SOFTWARES VOCÊ JÁ TRABALHA?" className="w-full p-4 bg-slate-900 border border-white/10 rounded-2xl h-24 text-white"></textarea>
              <button className="w-full bg-green-500 text-black font-black py-5 rounded-2xl uppercase hover:bg-white transition-all">Enviar Candidatura</button>
            </form>
          </div>
        )}

        {aba === 'certificado' && (
          <div className="py-20 text-center animate-in slide-in-from-top duration-500">
            <h2 className="text-5xl font-black italic uppercase mb-12 leading-tight">EMISSÃO DE <br/><span className="text-green-500 underline">CERTIFICADO A1</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto text-left">
              <div className="p-10 bg-slate-50 rounded-[3rem] border-2 border-slate-100 hover:border-green-500 transition-all">
                <p className="text-blue-500 font-black text-xs uppercase mb-2">Pessoa Física</p>
                <h4 className="text-3xl font-black italic mb-6">e-CPF A1 (1 ANO)</h4>
                <button onClick={() => window.open('https://wa.me/5588996000023?text=Quero%20e-CPF')} className="w-full bg-black text-white py-4 rounded-2xl font-black text-xs">COMPRAR AGORA</button>
              </div>
              <div className="p-10 bg-black text-white rounded-[3rem] shadow-green-500/10 shadow-2xl">
                <p className="text-green-500 font-black text-xs uppercase mb-2">Pessoa Jurídica</p>
                <h4 className="text-3xl font-black italic mb-6 text-white">e-CNPJ A1 (1 ANO)</h4>
                <button onClick={() => window.open('https://wa.me/5588996000023?text=Quero%20e-CNPJ')} className="w-full bg-green-500 text-black py-4 rounded-2xl font-black text-xs">RENOVAR AGORA</button>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="fixed bottom-0 left-0 w-full p-4 bg-white/80 border-t text-center text-[9px] font-black text-slate-400">
        © 2026 CLICK 7 SYSTEMS | EVERARDO ANDRADE | CLICK7SYSTEMS@GMAIL.COM
      </footer>
    </div>
  );
}