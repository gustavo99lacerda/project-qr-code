import { Reducer } from 'redux'
import { FormsActionTypes } from './actionTypes'
import { EstadoInicial } from './interface'

const estadoInicial: EstadoInicial = {
  formSelecionado: '',
  url: {
    conteudo: ''
  },
  whatsapp: {
    numero: '',
    mensagem: ''
  },
  texto: {
    conteudo: ''
  },
  vcard: {
    nome: '',
    sobrenome: '',
    email: '',
    telefone: '',
    empresa: '',
    cargo: '',
    endereco: '',
    cidade: '',
    cep: ''
  },
  evento: {
    nome: '',
    local: '',
    dataInicio: '',
    horarioInicio: '',
    dataTermino: '',
    horarioTermino: ''
  },
  email: {
    destinatario: '',
    assunto: '',
    mensagem: ''
  },
  telefone: {
    numero: ''
  },
  wifi: {
    nome: '',
    senha: ''
  },
  gps: {
    endereco: '',
    latitude: "",
    longitude: ""
  }
}

const Forms: Reducer<EstadoInicial> = (state = estadoInicial, action) => {
  switch (action.type) {
    case FormsActionTypes.SET_FORM_URL: {
      return {
        ...state,
        url: action.payload
      }
    }
    case FormsActionTypes.SET_FORM_EVENTO: {
      return {
        ...state,
        evento: action.payload
      }
    }
    case FormsActionTypes.SET_FORM_TEXTO: {
      return {
        ...state,
        texto: action.payload
      }
    }
    case FormsActionTypes.SET_FORM_WIFI: {
      return {
        ...state,
        wifi: action.payload
      }
    }
    case FormsActionTypes.SET_FORM_EMAIL: {
      return {
        ...state,
        email: action.payload
      }
    }
    case FormsActionTypes.SET_FORM_GPS: {
      return {
        ...state,
        gps: action.payload
      }
    }
    case FormsActionTypes.SET_FORM_WHATSAPP: {
      return {
        ...state,
        whatsapp: action.payload
      }
    }
    case FormsActionTypes.SET_FORM_TELEFONE: {
      return {
        ...state,
        telefone: action.payload
      }
    }
    case FormsActionTypes.SET_FORM_VCARD: {
      return {
        ...state,
        vcard: action.payload
      }
    }
    case FormsActionTypes.UPDATE_FORM_SELECIONADO: {
      return action.payload
    }
    default:
      return state
  }
}
export default Forms
