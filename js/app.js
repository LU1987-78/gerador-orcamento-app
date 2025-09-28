/**
 * Gerador de Orçamento - Aplicativo JavaScript
 * Versão: 1.0.0
 */

class GeradorOrcamento {
  constructor() {
    this.dadosOrcamento = {};
    this.init();
  }

  init() {
    this.bindEvents();
    this.setupValidation();
    console.log('Gerador de Orçamento inicializado com sucesso!');
  }

  bindEvents() {
    // Event listener para o formulário
    document.getElementById('formOrcamento').addEventListener('submit', (e) => {
      this.handleSubmit(e);
    });

    // Event listener para o botão PDF
    document.getElementById('btnPDF').addEventListener('click', () => {
      this.gerarPDF();
    });

    // Event listener para novo orçamento
    document.getElementById('btnNovo').addEventListener('click', () => {
      this.novoOrcamento();
    });

    // Event listeners para formatação em tempo real
    document.getElementById('valor').addEventListener('input', (e) => {
      this.formatarMoeda(e.target);
    });

    // Auto-save no localStorage
    this.setupAutoSave();
  }

  setupValidation() {
    // Validação customizada para campos
    const campos = ['cliente', 'servico', 'valor'];
    
    campos.forEach(campo => {
      const elemento = document.getElementById(campo);
      elemento.addEventListener('blur', () => {
        this.validarCampo(elemento);
      });
    });
  }

  setupAutoSave() {
    // Salvar dados automaticamente no localStorage
    const campos = ['cliente', 'email', 'servico', 'valor', 'desconto', 'validade'];
    
    campos.forEach(campo => {
      const elemento = document.getElementById(campo);
      elemento.addEventListener('input', () => {
        this.salvarRascunho();
      });
    });

    // Carregar rascunho ao inicializar
    this.carregarRascunho();
  }

  handleSubmit(e) {
    e.preventDefault();
    
    // Mostrar loading
    const btnSubmit = e.target.querySelector('button[type="submit"]');
    const originalText = btnSubmit.innerHTML;
    btnSubmit.innerHTML = '<span class="loading"></span> Gerando...';
    btnSubmit.disabled = true;

    // Simular processamento
    setTimeout(() => {
      this.processarOrcamento();
      btnSubmit.innerHTML = originalText;
      btnSubmit.disabled = false;
    }, 1000);
  }

  processarOrcamento() {
    // Coletar dados do formulário
    const cliente = document.getElementById('cliente').value.trim();
    const email = document.getElementById('email').value.trim();
    const servico = document.getElementById('servico').value.trim();
    const valor = parseFloat(document.getElementById('valor').value) || 0;
    const desconto = parseFloat(document.getElementById('desconto').value) || 0;
    const validade = parseInt(document.getElementById('validade').value) || 30;

    // Validar dados
    if (!this.validarDados(cliente, servico, valor)) {
      return;
    }

    // Calcular valores
    const valorDesconto = valor * (desconto / 100);
    const valorFinal = valor - valorDesconto;
    const dataVencimento = new Date();
    dataVencimento.setDate(dataVencimento.getDate() + validade);

    // Armazenar dados
    this.dadosOrcamento = {
      cliente,
      email,
      servico,
      valor,
      desconto,
      valorDesconto,
      valorFinal,
      validade,
      dataVencimento,
      dataGeracao: new Date()
    };

    // Exibir resultado
    this.exibirResultado();
    
    // Limpar rascunho
    this.limparRascunho();
  }

  validarDados(cliente, servico, valor) {
    if (!cliente) {
      this.mostrarAlerta('Por favor, informe o nome do cliente.', 'warning');
      return false;
    }

    if (!servico) {
      this.mostrarAlerta('Por favor, descreva o serviço.', 'warning');
      return false;
    }

    if (valor <= 0) {
      this.mostrarAlerta('Por favor, informe um valor válido para o serviço.', 'warning');
      return false;
    }

    return true;
  }

  validarCampo(elemento) {
    const valor = elemento.value.trim();
    
    if (elemento.hasAttribute('required') && !valor) {
      elemento.classList.add('is-invalid');
      return false;
    } else {
      elemento.classList.remove('is-invalid');
      elemento.classList.add('is-valid');
      return true;
    }
  }

  exibirResultado() {
    const { cliente, email, servico, valor, desconto, valorDesconto, valorFinal, dataVencimento } = this.dadosOrcamento;

    const resultado = `
      <div class="resultado-item">
        <strong><i class="fas fa-user text-primary me-2"></i>Cliente:</strong> ${cliente}
        ${email ? `<br><strong><i class="fas fa-envelope text-primary me-2"></i>Email:</strong> ${email}` : ''}
      </div>
      
      <div class="resultado-item">
        <strong><i class="fas fa-tools text-primary me-2"></i>Serviço:</strong><br>
        ${servico}
      </div>
      
      <div class="resultado-item">
        <strong><i class="fas fa-dollar-sign text-primary me-2"></i>Valor Original:</strong> 
        ${this.formatarValor(valor)}
      </div>
      
      ${desconto > 0 ? `
        <div class="resultado-item">
          <strong><i class="fas fa-percentage text-warning me-2"></i>Desconto:</strong> 
          ${desconto}% (${this.formatarValor(valorDesconto)})
        </div>
      ` : ''}
      
      <div class="resultado-item">
        <strong><i class="fas fa-calendar text-primary me-2"></i>Válido até:</strong> 
        ${this.formatarData(dataVencimento)}
      </div>
      
      <div class="resultado-item text-center">
        <strong><i class="fas fa-check-circle text-success me-2"></i>Valor Final:</strong><br>
        <span class="valor-final">${this.formatarValor(valorFinal)}</span>
      </div>
    `;

    document.getElementById('resultadoTexto').innerHTML = resultado;
    document.getElementById('resultadoCard').classList.remove('d-none');
    
    // Scroll suave para o resultado
    document.getElementById('resultadoCard').scrollIntoView({ 
      behavior: 'smooth', 
      block: 'center' 
    });
  }

  gerarPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const { cliente, email, servico, valor, desconto, valorFinal, dataVencimento, dataGeracao } = this.dadosOrcamento;

    // Configurar fonte
    doc.setFont('helvetica');

    // Cabeçalho
    doc.setFontSize(20);
    doc.setTextColor(13, 110, 253);
    doc.text('ORÇAMENTO DE SERVIÇO', 20, 25);

    // Linha separadora
    doc.setDrawColor(13, 110, 253);
    doc.setLineWidth(0.5);
    doc.line(20, 30, 190, 30);

    // Informações do orçamento
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    
    let yPos = 45;
    
    doc.setFont('helvetica', 'bold');
    doc.text('Cliente:', 20, yPos);
    doc.setFont('helvetica', 'normal');
    doc.text(cliente, 50, yPos);
    
    if (email) {
      yPos += 10;
      doc.setFont('helvetica', 'bold');
      doc.text('Email:', 20, yPos);
      doc.setFont('helvetica', 'normal');
      doc.text(email, 50, yPos);
    }

    yPos += 15;
    doc.setFont('helvetica', 'bold');
    doc.text('Descrição do Serviço:', 20, yPos);
    yPos += 8;
    doc.setFont('helvetica', 'normal');
    
    // Quebrar texto longo
    const servicoLines = doc.splitTextToSize(servico, 170);
    doc.text(servicoLines, 20, yPos);
    yPos += servicoLines.length * 6 + 10;

    // Valores
    doc.setFont('helvetica', 'bold');
    doc.text('Valor Original:', 20, yPos);
    doc.setFont('helvetica', 'normal');
    doc.text(this.formatarValor(valor), 70, yPos);

    if (desconto > 0) {
      yPos += 10;
      doc.setFont('helvetica', 'bold');
      doc.text('Desconto:', 20, yPos);
      doc.setFont('helvetica', 'normal');
      doc.text(`${desconto}%`, 70, yPos);
    }

    yPos += 15;
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(25, 135, 84);
    doc.text('Valor Final:', 20, yPos);
    doc.text(this.formatarValor(valorFinal), 70, yPos);

    // Validade
    yPos += 20;
    doc.setFontSize(10);
    doc.setTextColor(108, 117, 125);
    doc.setFont('helvetica', 'normal');
    doc.text(`Orçamento válido até: ${this.formatarData(dataVencimento)}`, 20, yPos);
    doc.text(`Gerado em: ${this.formatarData(dataGeracao)}`, 20, yPos + 8);

    // Rodapé
    doc.setFontSize(8);
    doc.text('Gerado pelo Gerador de Orçamento v1.0.0', 20, 280);

    // Salvar PDF
    const nomeArquivo = `orcamento_${cliente.replace(/\s+/g, '_').toLowerCase()}_${this.formatarDataArquivo(new Date())}.pdf`;
    doc.save(nomeArquivo);

    this.mostrarAlerta('PDF gerado com sucesso!', 'success');
  }

  novoOrcamento() {
    // Limpar formulário
    document.getElementById('formOrcamento').reset();
    
    // Esconder resultado
    document.getElementById('resultadoCard').classList.add('d-none');
    
    // Limpar validações
    document.querySelectorAll('.is-valid, .is-invalid').forEach(el => {
      el.classList.remove('is-valid', 'is-invalid');
    });
    
    // Scroll para o topo
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Focar no primeiro campo
    document.getElementById('cliente').focus();
    
    this.mostrarAlerta('Formulário limpo! Você pode criar um novo orçamento.', 'info');
  }

  formatarMoeda(elemento) {
    let valor = elemento.value.replace(/\D/g, '');
    valor = (valor / 100).toFixed(2);
    elemento.value = valor;
  }

  formatarValor(valor) {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(valor);
  }

  formatarData(data) {
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(data);
  }

  formatarDataArquivo(data) {
    return data.toISOString().split('T')[0];
  }

  salvarRascunho() {
    const rascunho = {
      cliente: document.getElementById('cliente').value,
      email: document.getElementById('email').value,
      servico: document.getElementById('servico').value,
      valor: document.getElementById('valor').value,
      desconto: document.getElementById('desconto').value,
      validade: document.getElementById('validade').value
    };
    
    localStorage.setItem('orcamento_rascunho', JSON.stringify(rascunho));
  }

  carregarRascunho() {
    const rascunho = localStorage.getItem('orcamento_rascunho');
    
    if (rascunho) {
      const dados = JSON.parse(rascunho);
      
      Object.keys(dados).forEach(campo => {
        const elemento = document.getElementById(campo);
        if (elemento && dados[campo]) {
          elemento.value = dados[campo];
        }
      });
    }
  }

  limparRascunho() {
    localStorage.removeItem('orcamento_rascunho');
  }

  mostrarAlerta(mensagem, tipo = 'info') {
    // Criar elemento de alerta
    const alerta = document.createElement('div');
    alerta.className = `alert alert-${tipo} alert-dismissible fade show position-fixed`;
    alerta.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    
    alerta.innerHTML = `
      ${mensagem}
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alerta);
    
    // Remover automaticamente após 5 segundos
    setTimeout(() => {
      if (alerta.parentNode) {
        alerta.remove();
      }
    }, 5000);
  }
}

// Inicializar aplicativo quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
  new GeradorOrcamento();
});

// Adicionar service worker para funcionalidade offline (opcional)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('Service Worker registrado com sucesso:', registration.scope);
      })
      .catch(error => {
        console.log('Falha ao registrar Service Worker:', error);
      });
  });
}
