// Agendamento online da SK Barbearia (usa a conexão criada em supabase.js)

// ----- Ajuste aqui se precisar -----
const ABERTURA = '09:00';
const FECHAMENTO = '19:00';      // último horário disponível = 30 min antes
const INTERVALO_MIN = 30;
const DIAS_FECHADOS = [0];       // 0 = domingo, 1 = segunda ... 6 = sábado
// -----------------------------------

const form = document.getElementById('form-agendamento');
const dataInput = document.getElementById('data');
const horarioSelect = document.getElementById('horario');
const btn = document.getElementById('btn-agendar');
const msg = document.getElementById('form-msg');

function paraMinutos(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function gerarHorarios() {
  const lista = [];
  for (let t = paraMinutos(ABERTURA); t < paraMinutos(FECHAMENTO); t += INTERVALO_MIN) {
    lista.push(String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'));
  }
  return lista;
}

const HORARIOS = gerarHorarios();

function hojeISO() {
  return new Date().toLocaleDateString('en-CA'); // AAAA-MM-DD no fuso do aparelho
}

function mostrar(texto, tipo) {
  msg.textContent = texto;
  msg.className = 'form-msg ' + (tipo || '');
}

function travarHorarios(texto) {
  horarioSelect.innerHTML = '';
  horarioSelect.add(new Option(texto, ''));
  horarioSelect.disabled = true;
}

async function carregarHorarios() {
  const data = dataInput.value;
  mostrar('');
  if (!data) return travarHorarios('Escolha a data primeiro');

  const [a, m, d] = data.split('-').map(Number);
  if (DIAS_FECHADOS.includes(new Date(a, m - 1, d).getDay())) {
    travarHorarios('Fechado neste dia');
    return mostrar('Não atendemos neste dia. Escolha outra data.', 'erro');
  }

  travarHorarios('Carregando...');
  const { data: ocupados, error } = await supabaseClient.rpc('horarios_ocupados', { p_data: data });
  if (error) {
    console.error(error);
    travarHorarios('Erro ao carregar');
    return mostrar('Não foi possível carregar os horários. Tente novamente.', 'erro');
  }

  const ocupadosSet = new Set((ocupados || []).map(o => String(o.horario).slice(0, 5)));
  const agora = new Date();
  const minutosAgora = agora.getHours() * 60 + agora.getMinutes();
  const ehHoje = data === hojeISO();

  horarioSelect.innerHTML = '';
  horarioSelect.add(new Option('Escolha o horário', ''));
  HORARIOS.forEach(h => {
    const passou = ehHoje && paraMinutos(h) <= minutosAgora;
    const livre = !ocupadosSet.has(h) && !passou;
    const opt = new Option(livre ? h : h + ' (indisponível)', h);
    opt.disabled = !livre;
    horarioSelect.add(opt);
  });
  horarioSelect.disabled = false;
}

dataInput.min = hojeISO();
dataInput.addEventListener('change', carregarHorarios);

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const nome = form.nome.value.trim();
  const telefone = form.telefone.value.trim();
  const servico = form.servico.value;
  const data = dataInput.value;
  const horario = horarioSelect.value;
  const observacao = form.observacao.value.trim();
  const digitos = telefone.replace(/\D/g, '');

  if (nome.length < 2) return mostrar('Digite seu nome.', 'erro');
  if (digitos.length < 10 || digitos.length > 13) return mostrar('Digite um WhatsApp válido com DDD.', 'erro');
  if (!servico) return mostrar('Escolha o serviço.', 'erro');
  if (!data || !horario) return mostrar('Escolha a data e o horário.', 'erro');

  btn.disabled = true;
  mostrar('Enviando...');

  const { error } = await supabaseClient.from('agendamentos').insert({
    nome, telefone, servico, data, horario, observacao: observacao || null
  });

  btn.disabled = false;

  if (error) {
    if (error.code === '23505') {
      mostrar('Esse horário acabou de ser ocupado. Escolha outro.', 'erro');
      return carregarHorarios();
    }
    console.error(error);
    return mostrar('Não foi possível agendar. Tente novamente em instantes.', 'erro');
  }

  const [a, m, d] = data.split('-');
  form.reset();
  travarHorarios('Escolha a data primeiro');
  mostrar(`Agendamento confirmado, ${nome}! Te esperamos em ${d}/${m}/${a} às ${horario}.`, 'ok');
});
