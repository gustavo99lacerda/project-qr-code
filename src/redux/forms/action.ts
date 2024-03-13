import { FormsActionTypes } from "./actionTypes";

export const setFormUrl = (payload: {
  conteudo?: string,
}) => ({
  type: FormsActionTypes.SET_FORM_URL,
  payload,
})

export const setFormGps = (payload: {
  latitude?: string,
  longitude?: string
}) => ({
  type: FormsActionTypes.SET_FORM_GPS,
  payload,
})

export const setFormEmail = (payload: {
  destinatario?: string,
  assunto?: string,
  mensagem?: string,
}) => ({
  type: FormsActionTypes.SET_FORM_EMAIL,
  payload,
})

export const setFormTelefone = (payload: {
  numero?: string,
}) => ({
  type: FormsActionTypes.SET_FORM_TELEFONE,
  payload,
})

export const setFormWhatsapp = (payload: {
  numero?: string,
  mensagem?: string,
}) => ({
  type: FormsActionTypes.SET_FORM_WHATSAPP,
  payload,
})

export const setFormWifi = (payload: {
  nome?: string,
  senha?: string,
}) => ({
  type: FormsActionTypes.SET_FORM_WIFI,
  payload,
})

export const setFormTexto = (payload: {
  conteudo?: string,
}) => ({
  type: FormsActionTypes.SET_FORM_TEXTO,
  payload,
})

export const setFormVcard = (payload: {
  nome?: string
  sobrenome?: string
  email?: string
  telefone?: string
  empresa?: string
  cargo?: string
  endereco?: string
  cidade?: string
  cep?: string
}) => ({
  type: FormsActionTypes.SET_FORM_VCARD,
  payload,
})

export const setFormEvento = (payload: {
  nome?: string,
  local?: string,
  dataInicio?: string,
  horarioInicio?: string,
  dataTermino?: string,
  horarioTermino?: string
}) => ({
  type: FormsActionTypes.SET_FORM_EVENTO,
  payload,
})

export const updateFormSelecionado = (payload: {
  formSelecionado?: string,
}) => ({
  type: FormsActionTypes.UPDATE_FORM_SELECIONADO,
  payload,
})

export const setIconQrCode = (payload: string) => ({
  type: FormsActionTypes.SET_ICON_QRCODE,
  payload
})
