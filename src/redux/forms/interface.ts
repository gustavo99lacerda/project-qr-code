export interface EstadoInicial {
  formSelecionado: string,
  url: {
    conteudo: string
  }
  whatsapp: {
    numero: string,
    mensagem: string
  }
  texto: {
    conteudo: string
  }
  vcard: {
    nome: string,
    sobrenome: string,
    email: string,
    telefone: string,
    empresa: string,
    cargo: string,
    endereco: string,
    cidade: string,
    cep: string
  }
  evento: {
    nome: string,
    local: string,
    dataInicio: string,
    horarioInicio: string,
    dataTermino: string,
    horarioTermino: string
  }
  email: {
    destinatario: string,
    assunto: string,
    mensagem: string
  }
  telefone: {
    numero: string
  }
  wifi: {
    nome: string
    senha: string
  }
  gps:{
    endereco: string
    latitude: string
    longitude: string
  }
  icon?: string
}
