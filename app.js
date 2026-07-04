var KEY = "oficina-campos-gerais-state";
var stages = [
  "Vistoria Inicial",
  "Autorizado pela seguradora",
  "Agendado com o cliente",
  "Carro em serviço",
  "Vistoria complementar",
  "Veículo finalizado"
];
var carModels = [
  "Onix", "HB20", "Corolla", "Gol", "Polo", "Virtus", "T-Cross", "Compass", "Renegade",
  "Chevrolet Onix", "Chevrolet Prisma", "Chevrolet Tracker", "Fiat Argo", "Fiat Cronos",
  "Fiat Mobi", "Fiat Strada", "Ford Ka", "Honda Civic", "Honda Fit", "Honda HR-V",
  "Hyundai HB20", "Hyundai Creta", "Jeep Compass", "Jeep Renegade", "Nissan Kicks",
  "Renault Kwid", "Renault Sandero", "Toyota Corolla", "Toyota Etios", "Toyota Hilux",
  "Toyota SW4", "Volkswagen Gol", "Volkswagen Polo", "Volkswagen T-Cross", "Volkswagen Virtus"
];
var insurers = [
  "Yelum", "HDI", "Bradesco Seguros", "Porto Seguro", "Azul Seguros", "Itaú Seguros",
  "Tokio Marine", "Liberty Seguros", "Allianz", "Mapfre", "Zurich", "Sompo Seguros",
  "Mitsui Sumitomo", "Alfa Seguradora", "Suhai", "Pottencial", "Sancor Seguros",
  "Caixa Seguradora", "Santander Auto", "Youse", "Aliro Seguro", "Generali", "Too Seguros"
];
var colors = [
  "BRANCO", "PRETO", "PRATA", "CINZA", "GRAFITE", "VERMELHO", "AZUL", "VERDE",
  "AMARELO", "BEGE", "MARROM", "DOURADO", "LARANJA", "ROXO", "VINHO"
];
var quickParts = [
  "Para-choque dianteiro", "Para-choque traseiro", "Alma do para-choque dianteiro",
  "Grade dianteira", "Farol direito", "Farol esquerdo", "Lanterna traseira direita",
  "Lanterna traseira esquerda", "Paralama dianteiro direito", "Paralama dianteiro esquerdo",
  "Parabarro dianteiro direito", "Parabarro dianteiro esquerdo", "Capô", "Radiador"
];
var quickNotes = [
  "Cliente avisado sobre andamento.", "Aguardando autorização da seguradora.",
  "Aguardando chegada de peças.", "Peças conferidas na oficina.",
  "Veículo liberado para serviço.", "Necessário complemento de vistoria."
];
var partsCatalog = buildPartsCatalog();

function normalizeCatalogKey(value) {
  return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
function buildPartsCatalog() {
  var seen = {};
  var items = [];
  function add(name) {
    var key = normalizeCatalogKey(name);
    if (!key || seen[key]) return;
    seen[key] = true;
    items.push(name);
  }
  function addAll(list) { list.forEach(add); }
  function frontRear(base) { ["dianteiro", "traseiro"].forEach(function(pos) { add(base + " " + pos); }); }
  function sides(base) { ["direito", "esquerdo"].forEach(function(side) { add(base + " " + side); }); }
  function frontRearSides(base) { ["dianteiro", "traseiro"].forEach(function(pos) { ["direito", "esquerdo"].forEach(function(side) { add(base + " " + pos + " " + side); }); }); }
  function upperLowerSides(base) { ["superior", "inferior"].forEach(function(pos) { ["direito", "esquerdo"].forEach(function(side) { add(base + " " + pos + " " + side); }); }); }

  addAll([
    "Capô", "Dobradiça do capô direita", "Dobradiça do capô esquerda", "Fechadura do capô", "Cabo de abertura do capô", "Vareta do capô", "Amortecedor do capô", "Isolador acústico do capô",
    "Painel frontal", "Painel traseiro", "Travessa dianteira", "Travessa traseira", "Travessa superior dianteira", "Travessa inferior dianteira", "Mini frente", "Frente interna", "Caixa de ar direita", "Caixa de ar esquerda",
    "Longarina dianteira direita", "Longarina dianteira esquerda", "Longarina traseira direita", "Longarina traseira esquerda", "Assoalho dianteiro", "Assoalho traseiro", "Túnel central", "Agregado dianteiro", "Subchassi dianteiro", "Subchassi traseiro",
    "Teto", "Forro do teto", "Coluna A direita", "Coluna A esquerda", "Coluna B direita", "Coluna B esquerda", "Coluna C direita", "Coluna C esquerda", "Rack de teto", "Friso do teto direito", "Friso do teto esquerdo",
    "Para-brisa", "Borracha do para-brisa", "Moldura do para-brisa", "Vigia traseiro", "Borracha do vigia traseiro", "Vidro lateral fixo direito", "Vidro lateral fixo esquerdo", "Vidro da porta dianteira direita", "Vidro da porta dianteira esquerda", "Vidro da porta traseira direita", "Vidro da porta traseira esquerda",
    "Limpador do para-brisa", "Braço do limpador direito", "Braço do limpador esquerdo", "Palheta do limpador", "Motor do limpador", "Reservatório do limpador", "Bomba do esguicho", "Esguicho do capô", "Mangueira do esguicho",
    "Grade dianteira", "Grade superior", "Grade inferior", "Grade central", "Grade lateral direita", "Grade lateral esquerda", "Moldura da grade", "Aplique da grade", "Emblema da grade",
    "Radiador", "Suporte do radiador", "Bucha do radiador", "Coxim do radiador", "Defletor do radiador", "Moldura do radiador", "Condensador do ar-condicionado", "Eletroventilador", "Ventoinha", "Hélice da ventoinha", "Reservatório de água", "Tampa do reservatório de água", "Mangueira superior do radiador", "Mangueira inferior do radiador", "Abraçadeira da mangueira do radiador", "Sensor de temperatura", "Válvula termostática", "Carcaça da válvula termostática", "Bomba d'água", "Intercooler",
    "Farol direito", "Farol esquerdo", "Lente do farol direito", "Lente do farol esquerdo", "Suporte do farol direito", "Suporte do farol esquerdo", "Lâmpada do farol", "Módulo do farol", "Farol de milha direito", "Farol de milha esquerdo", "Moldura do farol de milha direita", "Moldura do farol de milha esquerda", "Luz diurna direita", "Luz diurna esquerda", "Pisca dianteiro direito", "Pisca dianteiro esquerdo", "Pisca lateral direito", "Pisca lateral esquerdo", "Lanterna traseira direita", "Lanterna traseira esquerda", "Lente da lanterna direita", "Lente da lanterna esquerda", "Luz de placa", "Break light", "Refletor traseiro direito", "Refletor traseiro esquerdo",
    "Sensor de estacionamento dianteiro", "Sensor de estacionamento traseiro", "Moldura do sensor de estacionamento", "Câmera de ré", "Suporte da câmera de ré", "Chicote do para-choque", "Chicote dianteiro", "Chicote traseiro", "Buzina", "Relé", "Caixa de fusíveis", "Módulo de airbag", "Sensor de airbag", "Sensor ABS dianteiro direito", "Sensor ABS dianteiro esquerdo", "Sensor ABS traseiro direito", "Sensor ABS traseiro esquerdo",
    "Tampa traseira", "Tampa do porta-malas", "Fechadura da tampa traseira", "Maçaneta da tampa traseira", "Amortecedor da tampa traseira direito", "Amortecedor da tampa traseira esquerdo", "Dobradiça da tampa traseira direita", "Dobradiça da tampa traseira esquerda", "Spoiler da tampa traseira", "Emblema traseiro", "Friso da tampa traseira", "Moldura da placa traseira",
    "Portinhola do combustível", "Tampa do tanque", "Bocal do tanque", "Cabo da portinhola do combustível", "Tanque de combustível", "Cinta do tanque", "Protetor do tanque", "Bomba de combustível", "Filtro de combustível",
    "Roda dianteira direita", "Roda dianteira esquerda", "Roda traseira direita", "Roda traseira esquerda", "Calota dianteira direita", "Calota dianteira esquerda", "Calota traseira direita", "Calota traseira esquerda", "Pneu", "Estepe", "Suporte do estepe", "Capa de proteção do estepe", "Capa régida do estepe", "Macaco", "Chave de roda", "Parafuso de roda", "Porca de roda", "Bico da roda", "Sensor de pressão do pneu",
    "Painel do porta-malas", "Forração do porta-malas", "Tapete do porta-malas", "Caixa de ferramenta", "Triângulo", "Gancho de reboque", "Tampa do gancho de reboque dianteira", "Tampa do gancho de reboque traseira",
    "Painel de instrumentos", "Moldura do painel", "Console central", "Porta-luvas", "Tampa do porta-luvas", "Difusor de ar central", "Difusor de ar lateral direito", "Difusor de ar lateral esquerdo", "Volante", "Airbag do motorista", "Airbag do passageiro", "Cinto de segurança dianteiro direito", "Cinto de segurança dianteiro esquerdo", "Banco dianteiro direito", "Banco dianteiro esquerdo", "Banco traseiro", "Trilho do banco", "Apoio de cabeça", "Maçaneta interna direita", "Maçaneta interna esquerda", "Forro da porta dianteira direita", "Forro da porta dianteira esquerda", "Forro da porta traseira direita", "Forro da porta traseira esquerda",
    "Protetor de cárter", "Cárter", "Coxim do motor direito", "Coxim do motor esquerdo", "Coxim inferior do motor", "Suporte do motor", "Coxim do câmbio", "Correia dentada", "Correia de acessórios", "Tensor da correia", "Alternador", "Motor de partida", "Compressor do ar-condicionado", "Filtro de ar", "Caixa do filtro de ar", "Duto de admissão", "Coletor de admissão", "Coletor de escape", "Catalisador", "Silencioso", "Ponteira do escapamento", "Sonda lambda",
    "Amortecedor dianteiro direito", "Amortecedor dianteiro esquerdo", "Amortecedor traseiro direito", "Amortecedor traseiro esquerdo", "Mola dianteira direita", "Mola dianteira esquerda", "Mola traseira direita", "Mola traseira esquerda", "Batente do amortecedor", "Coifa do amortecedor", "Coxim do amortecedor", "Bandeja dianteira direita", "Bandeja dianteira esquerda", "Bucha da bandeja", "Pivô da suspensão", "Bieleta direita", "Bieleta esquerda", "Barra estabilizadora", "Bucha da barra estabilizadora", "Terminal de direção direito", "Terminal de direção esquerdo", "Barra axial direita", "Barra axial esquerda", "Caixa de direção", "Coifa da direção", "Cubo de roda", "Rolamento de roda",
    "Disco de freio dianteiro", "Disco de freio traseiro", "Pastilha de freio dianteira", "Pastilha de freio traseira", "Pinça de freio direita", "Pinça de freio esquerda", "Tambor de freio", "Sapata de freio", "Cilindro mestre", "Cilindro de roda", "Servo freio", "Flexível de freio", "Reservatório de fluido de freio", "Cabo do freio de mão"
  ]);

  frontRear("Para-choque");
  frontRear("Capa do para-choque");
  frontRear("Alma do para-choque");
  frontRear("Absorvedor do para-choque");
  frontRear("Aplique do para-choque");
  frontRear("Spoiler do para-choque");
  frontRear("Saia do para-choque");
  frontRear("Defletor do para-choque");
  frontRear("Moldura do para-choque");
  frontRearSides("Suporte do para-choque");
  frontRearSides("Guia do para-choque");
  frontRearSides("Acabamento do para-choque");
  upperLowerSides("Defletor");
  sides("Defletor lateral");
  sides("Moldura inferior");
  sides("Moldura lateral");
  sides("Aplique lateral");
  sides("Spoiler lateral");
  frontRearSides("Paralama");
  frontRearSides("Parabarro");
  frontRearSides("Moldura do paralama");
  frontRearSides("Caixa de roda");
  sides("Porta dianteira");
  sides("Porta traseira");
  sides("Folha da porta dianteira");
  sides("Folha da porta traseira");
  sides("Dobradiça da porta dianteira");
  sides("Dobradiça da porta traseira");
  sides("Limitador da porta dianteira");
  sides("Limitador da porta traseira");
  sides("Fechadura da porta dianteira");
  sides("Fechadura da porta traseira");
  sides("Maçaneta externa dianteira");
  sides("Maçaneta externa traseira");
  sides("Canaleta da porta dianteira");
  sides("Canaleta da porta traseira");
  sides("Pestana interna dianteira");
  sides("Pestana externa dianteira");
  sides("Pestana interna traseira");
  sides("Pestana externa traseira");
  sides("Borracha da porta dianteira");
  sides("Borracha da porta traseira");
  sides("Máquina do vidro dianteira");
  sides("Máquina do vidro traseira");
  sides("Motor do vidro dianteiro");
  sides("Motor do vidro traseiro");
  sides("Retrovisor");
  sides("Capa do retrovisor");
  sides("Base do retrovisor");
  sides("Pisca do retrovisor");
  sides("Lente do retrovisor");
  sides("Friso lateral");
  sides("Soleira lateral");
  sides("Saia lateral");

  return items.sort(function(a, b) { return a.localeCompare(b, "pt-BR"); });
}
var stageInfo = {
  "Vistoria Inicial": "Chegada e análise inicial",
  "Autorizado pela seguradora": "Liberação confirmada",
  "Agendado com o cliente": "Data combinada no calendário",
  "Carro em serviço": "Execução na oficina",
  "Vistoria complementar": "Complemento em andamento",
  "Veículo finalizado": "Pronto para retirada"
};
var nav = [
  ["dashboard", "Controle"],
  ["new", "Cadastrar entrada"],
  ["clients", "Clientes e veículos"],
  ["calendar", "Calendário"],
  ["users", "Usuários"]
];
var app = document.getElementById("app");
var state = loadState();
var currentUser = null;
var currentView = "dashboard";
var searchTerm = "";
var stageFilter = "Todos";
var insurerFilter = "Todas";
var quickFilter = "Todos";
var calendarDate = new Date();
var calendarMode = "Mensal";
var editingId = "";
var pendingFocus = null;
var currentTheme = "dark";

applyTheme();

function uid() {
  if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
  return String(Date.now()) + Math.random().toString(16).slice(2);
}

function loadState() {
  var raw = localStorage.getItem(KEY);
  if (raw) return JSON.parse(raw);
  var now = new Date().toISOString();
  return {
    users: [{ id: uid(), name: "Administrador", email: "admin@oficinacg.com", password: "admin123", role: "Administrador", createdAt: now }],
    vehicles: [{
      id: uid(), customerName: "Cliente exemplo", cpf: "000.000.000-00", phone: "(42) 99999-0000",
      broker: "Corretor exemplo", brokerPhone: "(42) 98888-0000", address: "Rua Campos Gerais, 100",
      car: "Toyota Corolla", plate: "ABC1D23", color: "Prata", model: "Corolla XEI 2.0", insurer: "Seguradora exemplo",
      stage: "Vistoria Inicial", scheduledDate: "", notes: "Registro modelo para demonstrar o fluxo.",
      entryAt: now, exitAt: "", createdBy: "Administrador",
      history: [{ date: now, type: "Entrada", text: "Veículo cadastrado na oficina.", user: "Administrador" }]
    }]
  };
}

function saveState() { localStorage.setItem(KEY, JSON.stringify(state)); }
function applyTheme() { document.documentElement.setAttribute("data-theme", currentTheme); }
function esc(v) { return String(v || "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\"", "&quot;").replaceAll("'", "&#039;"); }
function isoDate(d) { return d.toISOString().slice(0, 10); }
function dt(v) { if (!v) return "Não registrado"; return new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" }).format(new Date(v)); }
function to2(value) { return String(value).padStart(2, "0"); }
function validDateParts(day, month, year) {
  if (year < 2026 || year > 2099 || month < 1 || month > 12 || day < 1 || day > 31) return false;
  var date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}
function datePartsToIso(day, month, year) { return year + "-" + to2(month) + "-" + to2(day); }
function parseDateInput(value) {
  var text = String(value || "").trim();
  if (!text) return "";
  var iso = text.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (iso) {
    var iy = Number(iso[1]), im = Number(iso[2]), id = Number(iso[3]);
    return validDateParts(id, im, iy) ? datePartsToIso(id, im, iy) : "";
  }
  var digits = onlyDigits(text);
  if (digits.length !== 8) return "";
  var day = Number(digits.slice(0, 2));
  var month = Number(digits.slice(2, 4));
  var year = Number(digits.slice(4, 8));
  return validDateParts(day, month, year) ? datePartsToIso(day, month, year) : "";
}
function parseDateTimeInput(value) {
  var text = String(value || "").trim();
  if (!text) return "";
  var iso = text.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  var day, month, year, hour, minute;
  if (iso) {
    year = Number(iso[1]); month = Number(iso[2]); day = Number(iso[3]); hour = Number(iso[4]); minute = Number(iso[5]);
  } else {
    var digits = onlyDigits(text);
    if (digits.length !== 12) return "";
    day = Number(digits.slice(0, 2)); month = Number(digits.slice(2, 4)); year = Number(digits.slice(4, 8)); hour = Number(digits.slice(8, 10)); minute = Number(digits.slice(10, 12));
  }
  if (!validDateParts(day, month, year) || hour < 0 || hour > 23 || minute < 0 || minute > 59) return "";
  return new Date(year, month - 1, day, hour, minute, 0, 0).toISOString();
}
function formatDateForInput(value) {
  var iso = parseDateInput(value);
  if (!iso) return "";
  var p = iso.split("-");
  return p[2] + "/" + p[1] + "/" + p[0];
}
function formatDateTimeForInput(value) {
  if (!value) return "";
  var date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    var iso = parseDateTimeInput(value);
    date = iso ? new Date(iso) : null;
  }
  if (!date || Number.isNaN(date.getTime())) return "";
  if (!validDateParts(date.getDate(), date.getMonth() + 1, date.getFullYear())) return "";
  return to2(date.getDate()) + "/" + to2(date.getMonth() + 1) + "/" + date.getFullYear() + " " + to2(date.getHours()) + ":" + to2(date.getMinutes());
}
function currentDateTimeInput() { return formatDateTimeForInput(new Date().toISOString()); }
function maskDateValue(value) {
  var d = onlyDigits(value).slice(0, 8);
  if (d.length <= 2) return d;
  if (d.length <= 4) return d.slice(0, 2) + "/" + d.slice(2);
  return d.slice(0, 2) + "/" + d.slice(2, 4) + "/" + d.slice(4);
}
function maskDateTimeValue(value) {
  var d = onlyDigits(value).slice(0, 12);
  var out = maskDateValue(d.slice(0, 8));
  if (d.length > 8) out += " " + d.slice(8, 10);
  if (d.length > 10) out += ":" + d.slice(10, 12);
  return out;
}
function brDate(v) { var iso = parseDateInput(v); if (!iso) return "Sem data"; return formatDateForInput(iso); }
function dateOnly(v) { return formatDateForInput(v); }
function titleForView() { var found = nav.find(function(i) { return i[0] === currentView; }); return found ? found[1] : "Controle"; }
function onlyDigits(value) { return String(value || "").replace(/\D/g, ""); }
function normalizePlate(value) { return String(value || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); }
function formatPhone(value) {
  var d = onlyDigits(value).slice(0, 11);
  if (d.length <= 2) return d ? "(" + d : "";
  if (d.length <= 7) return "(" + d.slice(0, 2) + ") " + d.slice(2);
  return "(" + d.slice(0, 2) + ") " + d.slice(2, 7) + "-" + d.slice(7);
}
function formatCpfCnpj(value) {
  var d = onlyDigits(value).slice(0, 14);
  if (d.length <= 11) {
    if (d.length <= 3) return d;
    if (d.length <= 6) return d.slice(0, 3) + "." + d.slice(3);
    if (d.length <= 9) return d.slice(0, 3) + "." + d.slice(3, 6) + "." + d.slice(6);
    return d.slice(0, 3) + "." + d.slice(3, 6) + "." + d.slice(6, 9) + "-" + d.slice(9);
  }
  if (d.length <= 2) return d;
  if (d.length <= 5) return d.slice(0, 2) + "." + d.slice(2);
  if (d.length <= 8) return d.slice(0, 2) + "." + d.slice(2, 5) + "." + d.slice(5);
  if (d.length <= 12) return d.slice(0, 2) + "." + d.slice(2, 5) + "." + d.slice(5, 8) + "/" + d.slice(8);
  return d.slice(0, 2) + "." + d.slice(2, 5) + "." + d.slice(5, 8) + "/" + d.slice(8, 12) + "-" + d.slice(12);
}
function formatPlate(value) {
  var raw = normalizePlate(value);
  var out = "";
  for (var i = 0; i < raw.length && out.length < 7; i++) {
    var ch = raw[i];
    if (out.length < 3) {
      if (/[A-Z]/.test(ch)) out += ch;
    } else if (out.length === 3) {
      if (/\d/.test(ch)) out += ch;
    } else if (out.length === 4) {
      if (/[A-Z0-9]/.test(ch)) out += ch;
    } else if (/\d/.test(ch)) {
      out += ch;
    }
  }
  return out.length > 3 ? out.slice(0, 3) + "-" + out.slice(3) : out;
}
function isValidPlate(value) { return /^[A-Z]{3}-\d[A-Z0-9]\d{2}$/.test(formatPlate(value)); }
function formatAddress(value) {
  return String(value || "").replace(/\s+(\d+[A-Za-z]?)$/, ", $1").replace(/,\s*,/g, ",");
}
function titleCaseName(value) {
  return String(value || "").toLocaleLowerCase("pt-BR").replace(/(^|\s)(\S)/g, function(_, space, letter) {
    return space + letter.toLocaleUpperCase("pt-BR");
  });
}
function isValidCpf(value) {
  var cpf = onlyDigits(value);
  if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;
  var sum = 0;
  for (var i = 0; i < 9; i++) sum += Number(cpf[i]) * (10 - i);
  var first = (sum * 10) % 11;
  if (first === 10) first = 0;
  if (first !== Number(cpf[9])) return false;
  sum = 0;
  for (var j = 0; j < 10; j++) sum += Number(cpf[j]) * (11 - j);
  var second = (sum * 10) % 11;
  if (second === 10) second = 0;
  return second === Number(cpf[10]);
}
function isValidCnpj(value) {
  var cnpj = onlyDigits(value);
  if (cnpj.length !== 14 || /^(\d)\1+$/.test(cnpj)) return false;
  function digit(size) {
    var nums = cnpj.slice(0, size);
    var factors = size === 12 ? [5,4,3,2,9,8,7,6,5,4,3,2] : [6,5,4,3,2,9,8,7,6,5,4,3,2];
    var sum = 0;
    for (var i = 0; i < factors.length; i++) sum += Number(nums[i]) * factors[i];
    var result = sum % 11;
    return result < 2 ? 0 : 11 - result;
  }
  return digit(12) === Number(cnpj[12]) && digit(13) === Number(cnpj[13]);
}
function isValidDocument(value) {
  var d = onlyDigits(value);
  return d.length === 11 ? isValidCpf(d) : d.length === 14 ? isValidCnpj(d) : false;
}
function modelOptions() {
  var seen = {};
  carModels.forEach(function(item) { seen[item] = true; });
  state.vehicles.forEach(function(v) {
    var model = v.model || v.car;
    if (model) seen[model] = true;
  });
  return Object.keys(seen).sort();
}
function carIcon() {
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.2 10.5l1.35-3.4A2.8 2.8 0 0 1 9.15 5.4h5.7a2.8 2.8 0 0 1 2.6 1.7l1.35 3.4 1.2.55c.55.25.9.8.9 1.4v3.75c0 .55-.45 1-1 1h-1.25v.75c0 .55-.45 1-1 1h-1.1c-.55 0-1-.45-1-1v-.75h-7.1v.75c0 .55-.45 1-1 1h-1.1c-.55 0-1-.45-1-1v-.75H4.1c-.55 0-1-.45-1-1v-3.75c0-.6.35-1.15.9-1.4l1.2-.55Zm2.7-.35h8.2l-.85-2.15a1.15 1.15 0 0 0-1.08-.72H9.83c-.47 0-.9.28-1.08.72l-.85 2.15Zm-.95 4.2a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4Zm10.1 0a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4Z"/></svg>';
}
function daysInShop(v) {
  if (!v.entryAt) return 0;
  var end = v.exitAt ? new Date(v.exitAt) : new Date();
  var start = new Date(v.entryAt);
  return Math.max(0, Math.floor((end - start) / 86400000));
}
function isFinalized(v) { return v.stage === stages[5]; }
function isOverdue(v) { return v.scheduledDate && v.scheduledDate < isoDate(new Date()) && !isFinalized(v); }
function isToday(v) { return v.scheduledDate === isoDate(new Date()) && !isFinalized(v); }
function needsAttention(v) { return isOverdue(v) || (daysInShop(v) >= 7 && !isFinalized(v)); }
function insurerOptions() {
  var seen = {};
  insurers.forEach(function(value) { seen[value] = true; });
  state.vehicles.forEach(function(v) {
    var value = v.insurer || "Sem seguradora";
    seen[value] = true;
  });
  return Object.keys(seen).sort(function(a, b) { return a.localeCompare(b, "pt-BR"); });
}
function latestVehicleByPlate(plate, ignoreId) {
  var normalized = normalizePlate(plate);
  return state.vehicles.find(function(v) {
    return v.id !== ignoreId && normalizePlate(v.plate) === normalized;
  });
}
function latestVehicleByDocument(documentValue, ignoreId) {
  var normalized = onlyDigits(documentValue);
  return state.vehicles.find(function(v) {
    return v.id !== ignoreId && onlyDigits(v.cpf) === normalized;
  });
}
function setFieldValue(id, value) {
  var field = document.getElementById(id);
  if (field && value) field.value = value;
}
function showFormHint(text, danger) {
  var hint = document.getElementById("formHint");
  if (!hint) return;
  hint.textContent = text || "";
  hint.className = danger ? "form-hint error-hint span4" : "form-hint span4";
}
function fillVehicleFormFromExisting(vehicle, sourceText) {
  if (!vehicle) return;
  setFieldValue("customerName", vehicle.customerName);
  setFieldValue("cpf", formatCpfCnpj(vehicle.cpf));
  setFieldValue("phone", formatPhone(vehicle.phone));
  setFieldValue("address", formatAddress(vehicle.address));
  setFieldValue("broker", vehicle.broker);
  setFieldValue("brokerPhone", formatPhone(vehicle.brokerPhone));
  setFieldValue("model", vehicle.model || vehicle.car);
  setFieldValue("plate", formatPlate(vehicle.plate));
  setFieldValue("color", vehicle.color);
  setFieldValue("insurer", vehicle.insurer);
  renderPartsSelection(vehicle.parts || []);
  bindPartsPicker();
  showFormHint(sourceText || "Dados encontrados e preenchidos automaticamente.");
}
function normalizeParts(parts) {
  if (!Array.isArray(parts)) return [];
  return parts.map(function(part) {
    if (typeof part === "string") return { name: part, source: "Oficina", purchaseDate: "", deliveryDate: "", inShop: false, arrivedAt: "" };
    return {
      name: part.name,
      source: part.source || "Oficina",
      purchaseDate: part.purchaseDate || "",
      deliveryDate: part.deliveryDate || "",
      inShop: Boolean(part.inShop),
      arrivedAt: part.arrivedAt || ""
    };
  }).filter(function(part) { return part.name; });
}
function partsSummary(parts) {
  var normalized = normalizeParts(parts);
  if (!normalized.length) return "";
  var arrived = normalized.filter(function(part) { return part.inShop; }).length;
  return normalized.length + " peça(s)" + (arrived ? " ? " + arrived + " na oficina" : "");
}
function partsDetailHtml(parts) {
  var normalized = normalizeParts(parts);
  if (!normalized.length) return '<div class="empty">Nenhuma peça do orçamento selecionada.</div>';
  return '<div class="parts-detail">' + normalized.map(function(part) {
    var info = [
      part.source,
      part.purchaseDate ? 'Compra ' + brDate(part.purchaseDate) : '',
      part.deliveryDate ? 'Previsão ' + brDate(part.deliveryDate) : '',
      part.inShop ? 'Na oficina' + (part.arrivedAt ? ' em ' + brDate(part.arrivedAt) : '') : 'Pendente'
    ].filter(Boolean).join(' ? ');
    return '<div><strong>' + esc(part.name) + '</strong><span>' + esc(info) + '</span></div>';
  }).join('') + '</div>';
}
function normalizeSearch(value) {
  return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
function compactSearch(value) { return normalizeSearch(value).replace(/\s+/g, ""); }
function partScore(query, part) {
  var q = normalizeSearch(query);
  var p = normalizeSearch(part);
  var cq = compactSearch(query);
  var cp = compactSearch(part);
  if (q.length < 4) return -1;
  if (p.indexOf(q) === 0 || cp.indexOf(cq) === 0) return 0;
  if (p.split(" ").some(function(word) { return word.indexOf(q) === 0; })) return 1;
  return p.indexOf(q) >= 0 || cp.indexOf(cq) >= 0 ? 2 : -1;
}
function partSuggestions(query) {
  return partsCatalog.map(function(part) {
    return { name: part, score: partScore(query, part) };
  }).filter(function(item) {
    return item.score >= 0;
  }).sort(function(a, b) {
    return a.score - b.score || a.name.localeCompare(b.name, "pt-BR");
  }).slice(0, 24).map(function(item) {
    return item.name;
  });
}
function quickPartsHtml() {
  return '<div class="quick-parts">' + quickParts.map(function(part) {
    return '<button class="quick-chip" type="button" data-quick-part="' + esc(part) + '">' + esc(part) + '</button>';
  }).join('') + '</div>';
}
function partsSelectionHtml(parts) {
  var selected = normalizeParts(parts);
  return '<div class="parts-picker"><div class="parts-add"><div class="field"><label for="partSearch">Adicionar peça do orçamento</label><input id="partSearch" type="text" placeholder="Digite 4 letras, ex: para, grad, buch" autocomplete="off"><div id="partSuggest" class="part-suggestions" role="listbox"></div></div><button class="btn primary" type="button" id="addPartBtn">Adicionar</button></div>' + quickPartsHtml() + '<div class="parts-selected">' + (selected.length ? selected.map(partRowHtml).join('') : '<div class="empty">Nenhuma peça adicionada para este veículo.</div>') + '</div></div>';
}
function partRowHtml(part) {
  var arrived = part.arrivedAt || (part.inShop ? isoDate(new Date()) : "");
  return '<article class="part-row" data-selected-part="' + esc(part.name) + '" data-part-arrived-at="' + esc(arrived) + '"><div class="part-main"><strong>' + esc(part.name) + '</strong><span>' + (part.inShop ? 'Confirmada na oficina' + (arrived ? ' - ' + brDate(arrived) : '') : 'Pendente de chegada') + '</span></div><div class="part-controls"><select data-selected-source aria-label="Fornecedor da peça"><option ' + (part.source === 'Oficina' ? 'selected' : '') + '>Oficina</option><option ' + (part.source === 'Seguradora' ? 'selected' : '') + '>Seguradora</option></select><label class="mini-field">Compra<input class="date-mini" data-date-kind="date" data-part-purchase inputmode="numeric" type="text" placeholder="dd/mm/aaaa" value="' + esc(formatDateForInput(part.purchaseDate)) + '"></label><label class="mini-field">Previsão<input class="date-mini" data-date-kind="date" data-part-delivery inputmode="numeric" type="text" placeholder="dd/mm/aaaa" value="' + esc(formatDateForInput(part.deliveryDate)) + '"></label><label class="part-toggle"><input data-part-arrived type="checkbox" ' + (part.inShop ? 'checked' : '') + '><span>Na oficina</span></label><button class="part-remove" type="button" data-remove-part="' + esc(part.name) + '" aria-label="Remover peça">×</button></div></article>';
}
function renderPartsSelection(parts) {
  var holder = document.getElementById("partsSelection");
  if (holder) holder.innerHTML = partsSelectionHtml(parts);
}
function collectPartsFromForm() {
  return Array.from(document.querySelectorAll('[data-selected-part]')).map(function(row) {
    var source = row.querySelector('[data-selected-source]');
    var purchase = row.querySelector('[data-part-purchase]');
    var delivery = row.querySelector('[data-part-delivery]');
    var arrived = row.querySelector('[data-part-arrived]');
    return {
      name: row.dataset.selectedPart,
      source: source ? source.value : "Oficina",
      purchaseDate: purchase ? parseDateInput(purchase.value) : "",
      deliveryDate: delivery ? parseDateInput(delivery.value) : "",
      inShop: arrived ? arrived.checked : false,
      arrivedAt: arrived && arrived.checked ? (row.dataset.partArrivedAt || isoDate(new Date())) : ""
    };
  });
}
function renderPartSuggestions() {
  var input = document.getElementById("partSearch");
  var holder = document.getElementById("partSuggest");
  if (!input || !holder) return;
  var typed = input.value.trim();
  if (normalizeSearch(typed).length < 4) { holder.innerHTML = ""; return; }
  var selected = collectPartsFromForm().map(function(part) { return part.name.toLowerCase(); });
  var suggestions = partSuggestions(typed).filter(function(part) { return selected.indexOf(part.toLowerCase()) < 0; });
  holder.innerHTML = suggestions.length ? suggestions.map(function(part) {
    return '<button type="button" data-pick-part="' + esc(part) + '">' + esc(part) + '</button>';
  }).join('') : '<div class="part-suggestion-empty">Nenhuma sugestão. Você pode adicionar o texto digitado.</div>';
  holder.querySelectorAll('[data-pick-part]').forEach(function(button) {
    button.addEventListener('mousedown', function(e) {
      e.preventDefault();
      addPartFromSearch(button.dataset.pickPart);
    });
  });
}
function addPartFromSearch(nameFromSuggestion) {
  var input = document.getElementById("partSearch");
  if (!input) return;
  var name = String(nameFromSuggestion || input.value).trim();
  if (!name) return;
  var parts = collectPartsFromForm();
  if (!parts.some(function(part) { return part.name.toLowerCase() === name.toLowerCase(); })) {
    parts.push({ name: name, source: "Oficina", purchaseDate: "", deliveryDate: "", inShop: false });
  }
  renderPartsSelection(parts);
  bindPartsPicker();
  var nextInput = document.getElementById("partSearch");
  if (nextInput) nextInput.focus();
}
function bindPartsPicker() {
  var add = document.getElementById("addPartBtn");
  var input = document.getElementById("partSearch");
  if (add) add.addEventListener("click", function() { addPartFromSearch(); });
  if (input) input.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      addPartFromSearch();
    }
  });
  if (input) input.addEventListener("input", renderPartSuggestions);
  if (input) input.addEventListener("focus", renderPartSuggestions);
  if (input) input.addEventListener("blur", function() {
    window.setTimeout(function() {
      var holder = document.getElementById("partSuggest");
      if (holder) holder.innerHTML = "";
    }, 120);
  });
  document.querySelectorAll("[data-quick-part]").forEach(function(button) {
    button.addEventListener("click", function() { addPartFromSearch(button.dataset.quickPart); });
  });
  document.querySelectorAll("[data-part-arrived]").forEach(function(box) {
    box.addEventListener("change", function() {
      var row = box.closest('[data-selected-part]');
      if (row) row.dataset.partArrivedAt = box.checked ? isoDate(new Date()) : "";
      var parts = collectPartsFromForm();
      renderPartsSelection(parts);
      bindPartsPicker();
    });
  });
  document.querySelectorAll("[data-remove-part]").forEach(function(button) {
    button.addEventListener("click", function() {
      var parts = collectPartsFromForm().filter(function(part) { return part.name !== button.dataset.removePart; });
      renderPartsSelection(parts);
      bindPartsPicker();
    });
  });
  bindDateFields();
}
function renderComboSuggestions(id, options, minChars) {
  var input = document.getElementById(id);
  var holder = document.getElementById(id + "Suggest");
  if (!input || !holder) return;
  var typed = input.value.trim();
  if (normalizeSearch(typed).length < minChars) { holder.innerHTML = ""; return; }
  var q = normalizeSearch(typed);
  var compact = compactSearch(typed);
  var list = options.filter(function(option) {
    var normalized = normalizeSearch(option);
    return minChars === 0 || normalized.indexOf(q) >= 0 || compactSearch(option).indexOf(compact) >= 0;
  }).slice(0, 10);
  holder.innerHTML = list.map(function(option) {
    return '<button type="button" data-combo-value="' + esc(option) + '">' + esc(option) + '</button>';
  }).join('');
  holder.querySelectorAll('[data-combo-value]').forEach(function(button) {
    button.addEventListener('mousedown', function(e) {
      e.preventDefault();
      input.value = button.dataset.comboValue;
      holder.innerHTML = "";
      input.focus();
    });
  });
}
function bindComboField(id, options, minChars) {
  var input = document.getElementById(id);
  if (!input || input.dataset.comboBound) return;
  input.dataset.comboBound = "1";
  input.addEventListener('input', function() { renderComboSuggestions(id, options, minChars); });
  input.addEventListener('focus', function() { renderComboSuggestions(id, options, minChars); });
  input.addEventListener('blur', function() {
    window.setTimeout(function() {
      var holder = document.getElementById(id + "Suggest");
      if (holder) holder.innerHTML = "";
    }, 120);
  });
}
function bindDateFields() {
  document.querySelectorAll('[data-date-kind]').forEach(function(field) {
    if (field.dataset.dateBound) return;
    field.dataset.dateBound = "1";
    field.addEventListener('input', function(e) {
      e.target.value = e.target.dataset.dateKind === 'datetime' ? maskDateTimeValue(e.target.value) : maskDateValue(e.target.value);
      e.target.classList.remove('invalid');
    });
    field.addEventListener('blur', function(e) {
      var parser = e.target.dataset.dateKind === 'datetime' ? parseDateTimeInput : parseDateInput;
      var formatter = e.target.dataset.dateKind === 'datetime' ? formatDateTimeForInput : formatDateForInput;
      if (!e.target.value.trim()) return;
      var parsed = parser(e.target.value);
      if (!parsed) { e.target.classList.add('invalid'); return; }
      e.target.value = formatter(parsed);
      e.target.classList.remove('invalid');
    });
  });
}
function renderNotesSelection(notes) {
  var holder = document.getElementById('notesList');
  if (holder) holder.innerHTML = notes.length ? notes.map(noteItemHtml).join('') : '<div class="empty">Nenhuma observa\u00e7\u00e3o registrada.</div>';
}
function collectNotesFromForm() {
  return Array.from(document.querySelectorAll('[data-note-row]')).map(function(row) {
    var textField = row.querySelector('[data-note-text]');
    var text = textField ? textField.value.trim() : '';
    var original = row.dataset.noteOriginal || '';
    var updatedAt = row.dataset.noteUpdated || '';
    if (text && text !== original) updatedAt = new Date().toISOString();
    return { id: row.dataset.noteId || uid(), text: text, createdAt: row.dataset.noteCreated || new Date().toISOString(), updatedAt: updatedAt, user: row.dataset.noteUser || (currentUser ? currentUser.name : '') };
  }).filter(function(note) { return note.text; });
}
function addNoteMessage() {
  var draft = document.getElementById('noteDraft');
  if (!draft || !draft.value.trim()) return;
  var notes = collectNotesFromForm();
  notes.push({ id: uid(), text: draft.value.trim(), createdAt: new Date().toISOString(), updatedAt: '', user: currentUser ? currentUser.name : '' });
  draft.value = '';
  renderNotesSelection(notes);
  bindNotesEditor();
  draft = document.getElementById('noteDraft');
  if (draft) draft.focus();
}
function bindNotesEditor() {
  var add = document.getElementById('addNoteBtn');
  var draft = document.getElementById('noteDraft');
  if (add && !add.dataset.noteBound) { add.dataset.noteBound = "1"; add.addEventListener('click', addNoteMessage); }
  if (draft && !draft.dataset.noteBound) {
    draft.dataset.noteBound = "1";
    draft.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); addNoteMessage(); }
    });
  }
  document.querySelectorAll('[data-quick-note]').forEach(function(button) {
    if (button.dataset.noteBound) return;
    button.dataset.noteBound = "1";
    button.addEventListener('click', function() {
      var draft = document.getElementById('noteDraft');
      if (!draft) return;
      draft.value = button.dataset.quickNote;
      addNoteMessage();
    });
  });
}
function restorePendingFocus() {
  if (!pendingFocus) return;
  var field = document.getElementById(pendingFocus.id);
  if (field) {
    field.focus();
    if (typeof field.setSelectionRange === "function") {
      var start = Math.min(pendingFocus.start, field.value.length);
      var end = Math.min(pendingFocus.end, field.value.length);
      field.setSelectionRange(start, end);
    }
  }
  pendingFocus = null;
}

function render() {
  if (!currentUser) return renderLogin();
  var active = state.vehicles.filter(function(v) { return !v.exitAt; }).length;
  var finished = state.vehicles.filter(function(v) { return v.exitAt; }).length;
  app.innerHTML =
    '<section class="shell">' +
      '<aside class="side">' + brand(true) +
        '<nav class="nav">' + nav.map(function(item) { return '<button class="' + (currentView === item[0] ? 'active' : '') + '" data-nav="' + item[0] + '">' + item[1] + '</button>'; }).join('') + '</nav>' +
        '<div class="user">' + esc(currentUser.name) + '<span>' + esc(currentUser.role) + ' · ' + esc(currentUser.email) + '</span><button class="btn secondary" id="logout" style="width:100%; margin-top:12px">Sair</button></div>' +
      '</aside>' +
      '<section class="content">' +
        '<header class="top"><div><select class="mobile-nav" id="mobileNav">' + nav.map(function(item) { return '<option value="' + item[0] + '" ' + (currentView === item[0] ? 'selected' : '') + '>' + item[1] + '</option>'; }).join('') + '</select><h1>' + titleForView() + '</h1><p>' + active + ' veículo(s) ativo(s), ' + finished + ' saída(s) registrada(s).</p></div><div class="row"><button class="btn secondary" data-nav="new">Nova entrada</button><button class="btn primary" id="exportBtn">Exportar dados</button></div></header>' +
        '<main class="main">' + viewHtml() + '</main>' +
      '</section>' +
    '</section>';
  bind();
  restorePendingFocus();
}

function brand(side) {
  return '<div class="logo"><div class="logo-mark">' + carIcon() + '</div><div><strong>Oficina Campos Gerais</strong><span>' + (side ? 'Painel interno' : 'Controle de entrada, serviço e saída') + '</span></div></div>';
}

function renderLogin() {
  app.innerHTML =
    '<section class="login"><div class="login-main">' + brand(false) +
      '<h1>Acesse o painel da oficina</h1><p>Entre com seu acesso pessoal para acompanhar clientes, veículos, agenda e movimentações da oficina.</p>' +
      '<form class="form" id="loginForm"><div class="field"><label for="email">E-mail</label><input id="email" type="email" placeholder="seu@email.com" autocomplete="username" required></div><div class="field"><label for="password">Senha</label><input id="password" type="password" placeholder="Digite sua senha" autocomplete="current-password" required></div><div class="error" id="loginError"></div><button class="btn primary">Entrar</button></form>' +
    '</div><aside class="login-art" aria-label="Ilustração de veículo"></aside></section>';
  document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();
    var email = document.getElementById("email").value.trim().toLowerCase();
    var pass = document.getElementById("password").value;
    var user = state.users.find(function(u) { return u.email.toLowerCase() === email && u.password === pass; });
    if (!user) { document.getElementById("loginError").textContent = "E-mail ou senha inválidos."; return; }
    currentUser = user; currentView = "dashboard"; render();
  });
}

function viewHtml() {
  if (currentView === "new") return vehicleForm(editingId ? state.vehicles.find(function(v) { return v.id === editingId; }) : null);
  if (currentView === "clients") return clientsHtml();
  if (currentView === "calendar") return calendarHtml();
  if (currentView === "users") return usersHtml();
  return dashboardHtml();
}

function filtered() {
  var term = searchTerm.trim().toLowerCase();
  return state.vehicles.filter(function(v) {
    var okStage = stageFilter === "Todos" || v.stage === stageFilter;
    var okInsurer = insurerFilter === "Todas" || (v.insurer || "Sem seguradora") === insurerFilter;
    var okQuick =
      quickFilter === "Todos" ||
      (quickFilter === "Ativos" && !isFinalized(v)) ||
      (quickFilter === "Atrasados" && isOverdue(v)) ||
      (quickFilter === "Hoje" && isToday(v)) ||
      (quickFilter === "Sem agenda" && !v.scheduledDate && !isFinalized(v)) ||
      (quickFilter === "Finalizados" && isFinalized(v));
    var hay = [v.customerName, v.cpf, v.phone, v.broker, v.car, v.plate, v.color, v.model, v.insurer].join(" ").toLowerCase();
    return okStage && okInsurer && okQuick && (!term || hay.indexOf(term) >= 0);
  });
}

function filtersHtml() {
  return '<section class="toolbar"><div class="field"><label for="search">Buscar por placa, carro, modelo ou seguradora</label><input id="search" value="' + esc(searchTerm) + '" placeholder="Digite para filtrar"></div><div class="field"><label for="stageFilter">Etapa</label><select id="stageFilter"><option ' + (stageFilter === 'Todos' ? 'selected' : '') + '>Todos</option>' + stages.map(function(s) { return '<option ' + (stageFilter === s ? 'selected' : '') + '>' + s + '</option>'; }).join('') + '</select></div><div class="field"><label for="insurerFilter">Seguradora</label><select id="insurerFilter"><option ' + (insurerFilter === 'Todas' ? 'selected' : '') + '>Todas</option>' + insurerOptions().map(function(s) { return '<option ' + (insurerFilter === s ? 'selected' : '') + '>' + esc(s) + '</option>'; }).join('') + '</select></div><div class="field"><label for="quickFilter">Filtro rápido</label><select id="quickFilter">' + ['Todos', 'Ativos', 'Hoje', 'Atrasados', 'Sem agenda', 'Finalizados'].map(function(s) { return '<option ' + (quickFilter === s ? 'selected' : '') + '>' + s + '</option>'; }).join('') + '</select></div><button class="btn secondary" id="clearFilters">Limpar</button></section>';
}

function dashboardHtml() {
  var cars = filtered();
  var inService = state.vehicles.filter(function(v) { return v.stage === stages[3]; }).length;
  var scheduled = state.vehicles.filter(function(v) { return v.scheduledDate && !v.exitAt; }).length;
  var attention = state.vehicles.filter(needsAttention).length;
  return '<section class="stats"><div class="stat"><span>Total cadastrado</span><strong>' + state.vehicles.length + '</strong></div><div class="stat"><span>Em serviço</span><strong>' + inService + '</strong></div><div class="stat"><span>Agendados</span><strong>' + scheduled + '</strong></div><div class="stat"><span>Atenção</span><strong>' + attention + '</strong></div></section>' + filtersHtml() + '<section class="board">' + stages.map(function(stage) {
    var list = cars.filter(function(v) { return v.stage === stage; });
    return '<article class="column" data-stage-drop="' + esc(stage) + '"><div class="column-head"><div><h2>' + stage + '</h2><div class="help">' + stageInfo[stage] + '</div></div><span class="pill">' + list.length + '</span></div><div class="column-list">' + (list.length ? list.map(cardHtml).join('') : '<div class="empty">Nenhum veículo nesta etapa.</div>') + '</div></article>';
  }).join('') + '</section>';
}

function cardHtml(v) {
  var date = v.scheduledDate ? brDate(v.scheduledDate) : dateOnly(v.entryAt);
  var chips = '<span>' + esc(v.color || 'Sem cor') + '</span><span>' + esc(v.insurer || 'Sem seguradora') + '</span>';
  if (isOverdue(v)) chips += '<span class="warn-chip">Atrasado</span>';
  else if (isToday(v)) chips += '<span class="today-chip">Hoje</span>';
  return '<article class="card" draggable="true" data-card-id="' + v.id + '" title="Dê dois cliques para editar"><div class="card-line"><strong class="plate">' + esc(formatPlate(v.plate)) + '</strong>' + (date ? '<span class="card-date">' + esc(date) + '</span>' : '') + '</div><h3>' + esc(v.model || v.car || 'Veículo') + '</h3><div class="vehicle-tags">' + chips + '</div></article>';
}

function input(id, label, val, type, cls, req) {
  return '<div class="field ' + (cls || '') + '"><label for="' + id + '">' + label + '</label><input id="' + id + '" type="' + (type || 'text') + '" value="' + esc(val || '') + '" ' + (req ? 'required' : '') + '></div>';
}
function comboField(id, label, val, cls, req, placeholder) {
  return '<div class="field combo-field ' + (cls || '') + '"><label for="' + id + '">' + label + '</label><input id="' + id + '" type="text" value="' + esc(val || '') + '" placeholder="' + esc(placeholder || '') + '" autocomplete="off" ' + (req ? 'required' : '') + '><div id="' + id + 'Suggest" class="field-suggestions"></div></div>';
}
function normalizeNotes(vehicle) {
  if (!vehicle) return [];
  if (Array.isArray(vehicle.notesLog)) {
    return vehicle.notesLog.map(function(note) {
      return { id: note.id || uid(), text: note.text || '', createdAt: note.createdAt || new Date().toISOString(), updatedAt: note.updatedAt || '', user: note.user || '' };
    }).filter(function(note) { return note.text.trim(); });
  }
  if (vehicle.notes) return [{ id: uid(), text: vehicle.notes, createdAt: vehicle.entryAt || new Date().toISOString(), updatedAt: '', user: vehicle.createdBy || '' }];
  return [];
}
function noteItemHtml(note) {
  var updated = note.updatedAt ? '<span>Alterada em ' + dt(note.updatedAt) + '</span>' : '';
  return '<article class="note-item" data-note-row data-note-id="' + esc(note.id || uid()) + '" data-note-created="' + esc(note.createdAt || new Date().toISOString()) + '" data-note-updated="' + esc(note.updatedAt || '') + '" data-note-original="' + esc(note.text || '') + '" data-note-user="' + esc(note.user || (currentUser ? currentUser.name : '')) + '"><div class="note-meta"><strong>Observa\u00e7\u00e3o \u00b7 ' + dt(note.createdAt || new Date().toISOString()) + '</strong>' + updated + '</div><textarea data-note-text rows="2">' + esc(note.text || '') + '</textarea></article>';
}
function notesEditorHtml(v) {
  var notes = normalizeNotes(v);
  return '<div id="notesBox" class="notes-box"><div id="notesList" class="notes-list">' + (notes.length ? notes.map(noteItemHtml).join('') : '<div class="empty">Nenhuma observação registrada.</div>') + '</div><div class="note-composer"><textarea id="noteDraft" rows="2" placeholder="Escreva uma observação e pressione Enter"></textarea><button class="btn primary" type="button" id="addNoteBtn">Enviar</button></div>' + quickNotesHtml() + '</div>';
}
function notesDetailHtml(v) {
  var notes = normalizeNotes(v);
  if (!notes.length) return '<div class="empty">Nenhuma observa\u00e7\u00e3o registrada.</div>';
  return '<div class="notes-detail">' + notes.map(function(note) {
    return '<div><strong>' + dt(note.updatedAt || note.createdAt) + '</strong><p>' + esc(note.text) + '</p></div>';
  }).join('') + '</div>';
}
function stagePickerHtml(selected) {
  return '<div class="stage-picker">' + stages.map(function(stage) {
    return '<button class="stage-choice ' + (selected === stage ? 'active' : '') + '" type="button" data-stage-choice="' + esc(stage) + '">' + esc(stage) + '</button>';
  }).join('') + '</div>';
}
function quickNotesHtml() {
  return '<div class="quick-notes">' + quickNotes.map(function(note) {
    return '<button class="quick-chip" type="button" data-quick-note="' + esc(note) + '">' + esc(note) + '</button>';
  }).join('') + '</div>';
}
function vehicleForm(v) {
  v = v || {};
  var entry = formatDateTimeForInput(v.entryAt) || currentDateTimeInput();
  var model = v.model || v.car || "";
  var selectedStage = v.stage || stages[0];
  return '<section class="panel"><div class="form-head"><h2>' + (v.id ? 'Editar cadastro' : 'Cadastrar cliente e veículo') + '</h2><button class="btn secondary" type="button" id="printFichaBtn">Imprimir ficha</button></div><form id="vehicleForm" class="grid"><input type="hidden" id="vehicleId" value="' + esc(v.id || '') + '"><div id="formHint" class="form-hint span4"></div><div class="section">Dados do cliente</div>' +
    input('customerName', 'Nome completo', v.customerName, 'text', 'span2', true) + input('cpf', 'CPF/CNPJ', formatCpfCnpj(v.cpf), 'text', '', true) + input('phone', 'Telefone', formatPhone(v.phone), 'tel', '', true) + input('address', 'Endereço', formatAddress(v.address), 'text', 'span2', false) + input('broker', 'Corretor', v.broker, 'text', '', false) + input('brokerPhone', 'Telefone do corretor', formatPhone(v.brokerPhone), 'tel', '', false) +
    '<div class="section">Dados do veículo</div>' + comboField('model', 'Modelo do carro', model, 'span2', true, 'Digite para buscar modelo') + input('plate', 'Placa do carro', formatPlate(v.plate), 'text', '', true) + comboField('color', 'Cor', v.color, '', true, 'Selecione ou digite a cor') + comboField('insurer', 'Seguradora', v.insurer, '', true, 'Digite para buscar seguradora') +
    '<div class="field span2"><label>Etapa atual</label><input type="hidden" id="stage" value="' + esc(selectedStage) + '">' + stagePickerHtml(selectedStage) + '</div>' +
    '<div class="field"><label for="scheduledDate">Data agendada com o cliente</label><input id="scheduledDate" data-date-kind="date" inputmode="numeric" type="text" placeholder="dd/mm/aaaa" value="' + esc(formatDateForInput(v.scheduledDate)) + '"></div>' +
    '<div class="field"><label for="entryAt">Entrada do veículo</label><input id="entryAt" data-date-kind="datetime" inputmode="numeric" type="text" placeholder="dd/mm/aaaa hh:mm" value="' + esc(entry) + '"><label class="inline-check"><input id="entryNow" type="checkbox"> Usar data/hora atual</label></div>' +
    '<div class="section">Peças do orçamento</div><div id="partsSelection" class="span4">' + partsSelectionHtml(v.parts || []) + '</div>' +
    '<div class="section">Observações</div><div class="span4">' + notesEditorHtml(v) + '</div>' +
    '<div class="row span4"><button class="btn primary">' + (v.id ? 'Salvar alterações' : 'Cadastrar entrada') + '</button><button class="btn secondary" type="button" data-nav="dashboard">Voltar ao controle</button></div></form></section>';
}

function clientsHtml() {
  var rows = filtered().map(function(v) {
    return '<tr><td><strong>' + esc(v.customerName) + '</strong><br>CPF/CNPJ: ' + esc(v.cpf || '-') + '<br>' + esc(v.address || '') + '</td><td>' + esc(v.phone || '-') + '<br>Corretor: ' + esc(v.broker || '-') + '<br>' + esc(v.brokerPhone || '') + '</td><td><strong>' + esc(v.plate) + '</strong><br>' + esc(v.model || v.car) + ' · ' + esc(v.color) + '</td><td>' + esc(v.insurer || '-') + '</td><td><span class="badge">' + esc(v.stage) + '</span><br>Agenda: ' + brDate(v.scheduledDate) + '</td><td>Entrada: ' + dt(v.entryAt) + '<br>Saída: ' + dt(v.exitAt) + '</td><td><div class="row"><button class="btn secondary" data-edit="' + v.id + '">Editar</button><button class="btn secondary" data-detail="' + v.id + '">Detalhes</button></div></td></tr>';
  }).join('');
  return filtersHtml() + '<section class="table"><table><thead><tr><th>Cliente</th><th>Contato</th><th>Veículo</th><th>Seguradora</th><th>Etapa</th><th>Entrada/Saída</th><th>Ações</th></tr></thead><tbody>' + (rows || '<tr><td colspan="7">Nenhum cadastro encontrado.</td></tr>') + '</tbody></table></section>';
}

function calendarHtml() {
  var range = calendarRange();
  var title = calendarTitle(range.start, range.end);
  var names = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  var cells = calendarMode === 'Mensal' ? names.map(function(n) { return '<div class="day-name">' + n + '</div>'; }).join('') : '';
  for (var i = 0; i < range.days; i++) {
    var d = new Date(range.start); d.setDate(range.start.getDate() + i);
    var key = isoDate(d);
    var events = state.vehicles.filter(function(v) { return v.scheduledDate === key; });
    cells += '<div class="day ' + (calendarMode === 'Mensal' && d.getMonth() !== calendarDate.getMonth() ? 'muted' : '') + '"><div class="date-num">' + names[d.getDay()] + ' · ' + d.getDate() + '</div>' + events.map(function(v) { return '<button class="event" data-detail="' + v.id + '"><strong>' + esc(v.plate) + '</strong><br>' + esc(v.model || v.car || 'Veículo') + '</button>'; }).join('') + '</div>';
  }
  return '<section class="panel"><div class="calendar-tools"><div><h2 style="margin-bottom:4px">' + title + '</h2><div class="help">Alterne entre dia, semana, quinzena e mês.</div></div><div class="row"><select class="calendar-mode" id="calendarMode">' + ['Diário', 'Semanal', 'Quinzenal', 'Mensal'].map(function(mode) { return '<option ' + (calendarMode === mode ? 'selected' : '') + '>' + mode + '</option>'; }).join('') + '</select><button class="btn secondary" id="prevMonth">Anterior</button><button class="btn secondary" id="thisMonth">Hoje</button><button class="btn secondary" id="nextMonth">Próximo</button></div></div><div class="calendar mode-' + calendarModeClass() + '">' + cells + '</div></section>';
}

function startOfWeek(date) {
  var d = new Date(date);
  d.setDate(d.getDate() - d.getDay());
  return d;
}
function calendarRange() {
  if (calendarMode === 'Diário') return { start: new Date(calendarDate), end: new Date(calendarDate), days: 1 };
  if (calendarMode === 'Semanal') {
    var week = startOfWeek(calendarDate);
    var weekEnd = new Date(week); weekEnd.setDate(week.getDate() + 6);
    return { start: week, end: weekEnd, days: 7 };
  }
  if (calendarMode === 'Quinzenal') {
    var fortnight = startOfWeek(calendarDate);
    var fortnightEnd = new Date(fortnight); fortnightEnd.setDate(fortnight.getDate() + 13);
    return { start: fortnight, end: fortnightEnd, days: 14 };
  }
  var first = new Date(calendarDate.getFullYear(), calendarDate.getMonth(), 1);
  var start = startOfWeek(first);
  var end = new Date(start); end.setDate(start.getDate() + 41);
  return { start: start, end: end, days: 42 };
}
function calendarTitle(start, end) {
  if (calendarMode === 'Mensal') return new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(calendarDate);
  var fmt = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  return calendarMode + ' · ' + fmt.format(start) + (isoDate(start) === isoDate(end) ? '' : ' até ' + fmt.format(end));
}
function calendarModeClass() {
  if (calendarMode === 'Diário') return 'diario';
  if (calendarMode === 'Semanal') return 'semanal';
  if (calendarMode === 'Quinzenal') return 'quinzenal';
  return 'mensal';
}
function moveCalendar(direction) {
  if (calendarMode === 'Diário') calendarDate.setDate(calendarDate.getDate() + direction);
  else if (calendarMode === 'Semanal') calendarDate.setDate(calendarDate.getDate() + (7 * direction));
  else if (calendarMode === 'Quinzenal') calendarDate.setDate(calendarDate.getDate() + (14 * direction));
  else calendarDate = new Date(calendarDate.getFullYear(), calendarDate.getMonth() + direction, 1);
}

function usersHtml() {
  return '<section class="panel" style="margin-bottom:18px"><h2>Criar login da equipe</h2><form id="userForm" class="grid">' + input('userName', 'Nome', '', 'text', '', true) + input('userEmail', 'E-mail', '', 'email', '', true) + input('userPassword', 'Senha', '', 'password', '', true) + '<div class="field"><label for="userRole">Perfil</label><select id="userRole"><option>Atendimento</option><option>Oficina</option><option>Administrador</option></select></div><div class="row span4"><button class="btn primary">Criar usuário</button></div></form></section><section class="table"><table><thead><tr><th>Nome</th><th>E-mail</th><th>Perfil</th><th>Criado em</th></tr></thead><tbody>' + state.users.map(function(u) { return '<tr><td><strong>' + esc(u.name) + '</strong></td><td>' + esc(u.email) + '</td><td>' + esc(u.role) + '</td><td>' + dt(u.createdAt) + '</td></tr>'; }).join('') + '</tbody></table></section>';
}

function bind() {
  document.querySelectorAll('[data-nav]').forEach(function(b) { b.addEventListener('click', function() { editingId = ''; currentView = b.dataset.nav; render(); }); });
  var mobile = document.getElementById('mobileNav'); if (mobile) mobile.addEventListener('change', function(e) { editingId = ''; currentView = e.target.value; render(); });
  var logout = document.getElementById('logout'); if (logout) logout.addEventListener('click', function() { currentUser = null; renderLogin(); });
  var exp = document.getElementById('exportBtn'); if (exp) exp.addEventListener('click', exportData);
  var search = document.getElementById('search'); if (search) search.addEventListener('input', function(e) { searchTerm = e.target.value; pendingFocus = { id: 'search', start: e.target.selectionStart || e.target.value.length, end: e.target.selectionEnd || e.target.value.length }; render(); });
  var sf = document.getElementById('stageFilter'); if (sf) sf.addEventListener('change', function(e) { stageFilter = e.target.value; render(); });
  var insurer = document.getElementById('insurerFilter'); if (insurer) insurer.addEventListener('change', function(e) { insurerFilter = e.target.value; render(); });
  var quick = document.getElementById('quickFilter'); if (quick) quick.addEventListener('change', function(e) { quickFilter = e.target.value; render(); });
  var clear = document.getElementById('clearFilters'); if (clear) clear.addEventListener('click', function() { searchTerm = ''; stageFilter = 'Todos'; insurerFilter = 'Todas'; quickFilter = 'Todos'; render(); });
  var vf = document.getElementById('vehicleForm'); if (vf) vf.addEventListener('submit', saveVehicle);
  if (vf) bindVehicleFormHelpers();
  var uf = document.getElementById('userForm'); if (uf) uf.addEventListener('submit', saveUser);
  document.querySelectorAll('[data-stage]').forEach(function(s) { s.addEventListener('change', function() { updateStage(s.dataset.stage, s.value); }); });
  document.querySelectorAll('[data-card-id]').forEach(function(card) {
    card.addEventListener('dblclick', function() {
      editingId = card.dataset.cardId;
      currentView = 'new';
      render();
    });
    card.addEventListener('dragstart', function(e) {
      e.dataTransfer.setData('text/plain', card.dataset.cardId);
      card.classList.add('dragging');
    });
    card.addEventListener('dragend', function() {
      card.classList.remove('dragging');
      document.querySelectorAll('.drop-ready').forEach(function(col) { col.classList.remove('drop-ready'); });
    });
  });
  document.querySelectorAll('[data-stage-drop]').forEach(function(column) {
    column.addEventListener('dragover', function(e) {
      e.preventDefault();
      column.classList.add('drop-ready');
    });
    column.addEventListener('dragleave', function(e) {
      if (!column.contains(e.relatedTarget)) column.classList.remove('drop-ready');
    });
    column.addEventListener('drop', function(e) {
      e.preventDefault();
      column.classList.remove('drop-ready');
      var id = e.dataTransfer.getData('text/plain');
      if (id) updateStage(id, column.dataset.stageDrop);
    });
  });
  document.querySelectorAll('[data-detail]').forEach(function(b) { b.addEventListener('click', function() { details(b.dataset.detail); }); });
  document.querySelectorAll('[data-finish]').forEach(function(b) { b.addEventListener('click', function() { finish(b.dataset.finish); }); });
  document.querySelectorAll('[data-edit]').forEach(function(b) { b.addEventListener('click', function() { editingId = b.dataset.edit; currentView = 'new'; render(); }); });
  var mode = document.getElementById('calendarMode'); if (mode) mode.addEventListener('change', function(e) { calendarMode = e.target.value; render(); });
  var prev = document.getElementById('prevMonth'); if (prev) prev.addEventListener('click', function() { moveCalendar(-1); render(); });
  var next = document.getElementById('nextMonth'); if (next) next.addEventListener('click', function() { moveCalendar(1); render(); });
  var today = document.getElementById('thisMonth'); if (today) today.addEventListener('click', function() { calendarDate = new Date(); render(); });
}

function bindVehicleFormHelpers() {
  var id = document.getElementById('vehicleId').value;
  var customerName = document.getElementById('customerName');
  var cpf = document.getElementById('cpf');
  var phone = document.getElementById('phone');
  var brokerPhone = document.getElementById('brokerPhone');
  var plate = document.getElementById('plate');
  var address = document.getElementById('address');
  var entryNow = document.getElementById('entryNow');
  var entryAt = document.getElementById('entryAt');
  var print = document.getElementById('printFichaBtn');
  bindComboField('model', modelOptions(), 2);
  bindComboField('insurer', insurerOptions(), 2);
  bindComboField('color', colors, 0);
  bindDateFields();
  bindNotesEditor();
  document.querySelectorAll('[data-stage-choice]').forEach(function(button) {
    button.addEventListener('click', function() {
      var field = document.getElementById('stage');
      if (field) field.value = button.dataset.stageChoice;
      document.querySelectorAll('[data-stage-choice]').forEach(function(item) { item.classList.toggle('active', item === button); });
    });
  });
  if (print) print.addEventListener('click', printFichaFromForm);
  if (customerName) customerName.addEventListener('input', function(e) {
    var start = e.target.selectionStart;
    e.target.value = titleCaseName(e.target.value);
    if (typeof e.target.setSelectionRange === 'function') e.target.setSelectionRange(start, start);
  });
  if (cpf) {
    cpf.addEventListener('input', function(e) {
      e.target.value = formatCpfCnpj(e.target.value);
      var found = !id && latestVehicleByDocument(e.target.value, id);
      if (found && onlyDigits(e.target.value).length >= 11) fillVehicleFormFromExisting(found, "Cliente encontrado pelo documento. Dados reaproveitados.");
    });
    cpf.addEventListener('blur', function(e) {
      e.target.value = formatCpfCnpj(e.target.value);
      if (e.target.value && !isValidDocument(e.target.value)) showFormHint("CPF/CNPJ inválido. Confira o documento.", true);
    });
  }
  if (phone) phone.addEventListener('input', function(e) { e.target.value = formatPhone(e.target.value); });
  if (brokerPhone) brokerPhone.addEventListener('input', function(e) { e.target.value = formatPhone(e.target.value); });
  if (plate) {
    plate.addEventListener('input', function(e) {
      e.target.value = formatPlate(e.target.value);
      e.target.classList.remove('invalid');
      var found = !id && latestVehicleByPlate(e.target.value, id);
      if (found && isValidPlate(e.target.value)) fillVehicleFormFromExisting(found, "Veículo já cadastrado. Dados do cliente e do carro foram preenchidos.");
    });
    plate.addEventListener('blur', function(e) {
      e.target.value = formatPlate(e.target.value);
      if (e.target.value && !isValidPlate(e.target.value)) {
        e.target.classList.add('invalid');
        showFormHint("Placa inválida. Use ABC-1234 ou ABC-1D23.", true);
      }
    });
  }
  if (address) address.addEventListener('blur', function(e) { e.target.value = formatAddress(e.target.value); });
  if (entryNow && entryAt) entryNow.addEventListener('change', function(e) {
    if (e.target.checked) {
      entryAt.value = currentDateTimeInput();
      entryAt.classList.remove('invalid');
    }
  });
  bindPartsPicker();
}

function formVehicle() {
  var entry = document.getElementById('entryAt').value;
  var model = document.getElementById('model').value.trim();
  var notesLog = collectNotesFromForm();
  return {
    customerName: titleCaseName(document.getElementById('customerName').value.trim()), cpf: formatCpfCnpj(document.getElementById('cpf').value), phone: formatPhone(document.getElementById('phone').value),
    address: formatAddress(document.getElementById('address').value.trim()), broker: document.getElementById('broker').value.trim(), brokerPhone: formatPhone(document.getElementById('brokerPhone').value),
    car: model, plate: formatPlate(document.getElementById('plate').value), color: document.getElementById('color').value.trim(), model: model, insurer: document.getElementById('insurer').value.trim(),
    stage: document.getElementById('stage').value, scheduledDate: parseDateInput(document.getElementById('scheduledDate').value), entryAt: parseDateTimeInput(entry) || new Date().toISOString(), notes: notesLog.map(function(note) { return note.text; }).join('\n'), notesLog: notesLog, parts: collectPartsFromForm()
  };
}
function invalidPartDateField() {
  return Array.from(document.querySelectorAll('[data-part-purchase], [data-part-delivery]')).find(function(field) {
    return field.value.trim() && !parseDateInput(field.value);
  });
}

function saveVehicle(e) {
  e.preventDefault();
  var id = document.getElementById('vehicleId').value;
  var plateField = document.getElementById('plate');
  var scheduledField = document.getElementById('scheduledDate');
  var entryField = document.getElementById('entryAt');
  if (!isValidPlate(plateField.value)) {
    plateField.classList.add('invalid');
    showFormHint("Placa inv\u00e1lida. Use ABC-1234 ou ABC-1D23.", true);
    plateField.focus();
    return;
  }
  if (scheduledField.value.trim() && !parseDateInput(scheduledField.value)) {
    scheduledField.classList.add('invalid');
    showFormHint("Data agendada inv\u00e1lida. Use dd/mm/aaaa entre 2026 e 2099.", true);
    scheduledField.focus();
    return;
  }
  if (!parseDateTimeInput(entryField.value)) {
    entryField.classList.add('invalid');
    showFormHint("Entrada inv\u00e1lida. Use dd/mm/aaaa hh:mm entre 2026 e 2099.", true);
    entryField.focus();
    return;
  }
  var badPartDate = invalidPartDateField();
  if (badPartDate) {
    badPartDate.classList.add('invalid');
    showFormHint("Data de pe\u00e7a inv\u00e1lida. Use dd/mm/aaaa entre 2026 e 2099.", true);
    badPartDate.focus();
    return;
  }
  var data = formVehicle();
  if (!isValidDocument(data.cpf)) {
    showFormHint("CPF/CNPJ inv\u00e1lido. Confira o documento antes de salvar.", true);
    var cpfField = document.getElementById('cpf');
    if (cpfField) cpfField.focus();
    return;
  }
  var now = new Date().toISOString();
  if (id) {
    var idx = state.vehicles.findIndex(function(v) { return v.id === id; });
    state.vehicles[idx] = Object.assign({}, state.vehicles[idx], data);
    state.vehicles[idx].history.push({ date: now, type: 'Cadastro', text: 'Cadastro atualizado.', user: currentUser.name });
  } else {
    data.id = uid(); data.exitAt = ''; data.createdBy = currentUser.name; data.history = [{ date: now, type: 'Entrada', text: 'Ve\u00edculo cadastrado na oficina.', user: currentUser.name }];
    state.vehicles.unshift(data);
  }
  saveState(); editingId = ''; currentView = 'dashboard'; render();
}

function updateStage(id, stage) {
  var v = state.vehicles.find(function(x) { return x.id === id; }); if (!v) return;
  if (v.stage === stage) return;
  var old = v.stage; v.stage = stage;
  if (stage === stages[5] && !v.exitAt) v.exitAt = new Date().toISOString();
  if (stage !== stages[5]) v.exitAt = '';
  v.history.push({ date: new Date().toISOString(), type: 'Etapa', text: 'Etapa alterada de "' + old + '" para "' + stage + '".', user: currentUser.name });
  saveState(); render();
}

function finish(id) {
  var v = state.vehicles.find(function(x) { return x.id === id; }); if (!v) return;
  v.stage = stages[5]; v.exitAt = new Date().toISOString();
  v.history.push({ date: v.exitAt, type: 'Saída', text: 'Saída do veículo registrada.', user: currentUser.name });
  saveState(); render();
}

function saveUser(e) {
  e.preventDefault();
  var email = document.getElementById('userEmail').value.trim().toLowerCase();
  if (state.users.some(function(u) { return u.email.toLowerCase() === email; })) { alert('Já existe um usuário com este e-mail.'); return; }
  state.users.push({ id: uid(), name: document.getElementById('userName').value.trim(), email: email, password: document.getElementById('userPassword').value, role: document.getElementById('userRole').value, createdAt: new Date().toISOString() });
  saveState(); render();
}

function details(id) {
  var v = state.vehicles.find(function(x) { return x.id === id; }); if (!v) return;
  var div = document.createElement('div'); div.className = 'backdrop';
  div.innerHTML = '<section class="modal"><div class="modal-head"><div><h2>' + esc(formatPlate(v.plate)) + ' \u00b7 ' + esc(v.model || v.car) + '</h2><div class="help">' + esc(v.customerName) + ' \u00b7 ' + esc(v.phone) + '</div></div><button class="close" aria-label="Fechar">\u00d7</button></div><section class="grid" style="margin-bottom:18px">' + inputReadonly('Cliente', v.customerName, 'span2') + inputReadonly('CPF/CNPJ', v.cpf, '') + inputReadonly('Telefone', v.phone, '') + inputReadonly('Endere\u00e7o', v.address, 'span2') + inputReadonly('Corretor', v.broker, '') + inputReadonly('Telefone do corretor', v.brokerPhone, '') + inputReadonly('Modelo', v.model || v.car, '') + inputReadonly('Cor', v.color, '') + inputReadonly('Seguradora', v.insurer, '') + inputReadonly('Agenda', brDate(v.scheduledDate), '') + '</section><h3>Observa\u00e7\u00f5es</h3>' + notesDetailHtml(v) + '<h3>Pe\u00e7as do or\u00e7amento</h3>' + partsDetailHtml(v.parts) + '<h3>Hist\u00f3rico</h3><div class="history">' + v.history.slice().reverse().map(function(h) { return '<div class="history-item"><strong>' + esc(h.type) + ' \u00b7 ' + dt(h.date) + '</strong><span>' + esc(h.text) + '</span><span class="help">Registrado por ' + esc(h.user) + '</span></div>'; }).join('') + '</div><div class="row" style="margin-top:18px"><button class="btn secondary" data-modal-edit="' + v.id + '">Editar cadastro</button><button class="btn primary" data-modal-finish="' + v.id + '">Registrar sa\u00edda</button></div></section>';
  document.body.appendChild(div);
  div.querySelector('.close').addEventListener('click', function() { div.remove(); });
  div.addEventListener('click', function(e) { if (e.target === div) div.remove(); });
  div.querySelector('[data-modal-edit]').addEventListener('click', function() { div.remove(); editingId = v.id; currentView = 'new'; render(); });
  div.querySelector('[data-modal-finish]').addEventListener('click', function() { div.remove(); finish(v.id); });
}

function inputReadonly(label, val, cls) { return '<div class="field ' + cls + '"><label>' + label + '</label><input readonly value="' + esc(val || '') + '"></div>'; }

function printRows(label, value) { return '<div><span>' + label + '</span><strong>' + esc(value || '-') + '</strong></div>'; }
function buildPrintSheet(data) {
  var parts = normalizeParts(data.parts);
  var notes = collectNotesFromForm();
  return '<section class="print-sheet" id="printSheet"><header><h1>Oficina Campos Gerais</h1><p>Ficha de entrada e acompanhamento do veículo</p></header><div class="print-grid"><section><h2>Cliente</h2>' + printRows('Nome', data.customerName) + printRows('CPF/CNPJ', data.cpf) + printRows('Telefone', data.phone) + printRows('Endereço', data.address) + printRows('Corretor', data.broker) + printRows('Telefone do corretor', data.brokerPhone) + '</section><section><h2>Veículo</h2>' + printRows('Modelo', data.model || data.car) + printRows('Placa', data.plate) + printRows('Cor', data.color) + printRows('Seguradora', data.insurer) + printRows('Etapa', data.stage) + printRows('Entrada', formatDateTimeForInput(data.entryAt)) + printRows('Agenda', brDate(data.scheduledDate)) + '</section></div><section><h2>Peças do orçamento</h2><table><thead><tr><th>Peça</th><th>Fornecedor</th><th>Compra</th><th>Previsão</th><th>Status</th></tr></thead><tbody>' + (parts.length ? parts.map(function(part) { return '<tr><td>' + esc(part.name) + '</td><td>' + esc(part.source) + '</td><td>' + esc(brDate(part.purchaseDate)) + '</td><td>' + esc(brDate(part.deliveryDate)) + '</td><td>' + esc(part.inShop ? 'Na oficina' : 'Pendente') + '</td></tr>'; }).join('') : '<tr><td colspan="5">Nenhuma peça registrada.</td></tr>') + '</tbody></table></section><section><h2>Observações</h2>' + (notes.length ? notes.map(function(note) { return '<p><strong>' + dt(note.updatedAt || note.createdAt) + '</strong> - ' + esc(note.text) + '</p>'; }).join('') : '<p>Nenhuma observação registrada.</p>') + '</section><footer><div>Responsável: ______________________________</div><div>Cliente: ______________________________</div><div>Data: ____/____/________</div></footer></section>';
}
function printFichaFromForm() {
  var old = document.getElementById('printSheet');
  if (old) old.remove();
  var wrapper = document.createElement('div');
  wrapper.innerHTML = buildPrintSheet(formVehicle());
  document.body.appendChild(wrapper.firstChild);
  window.print();
}
function exportData() {
  var publicUsers = state.users.map(function(u) { return { id: u.id, name: u.name, email: u.email, role: u.role, createdAt: u.createdAt }; });
  var blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), vehicles: state.vehicles, users: publicUsers }, null, 2)], { type: 'application/json' });
  var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'oficina-campos-gerais-' + isoDate(new Date()) + '.json'; a.click(); URL.revokeObjectURL(a.href);
}

render();
