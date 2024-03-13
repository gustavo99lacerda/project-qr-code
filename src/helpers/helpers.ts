export function formatadorDeDatas(date: string) {

  let formatDate

  if (date?.includes('-')) {
    formatDate = date?.split('-').reverse().join('/')
  } else {
    formatDate = date?.split('/').reverse().join('/')
  }

  return formatDate
}

export function converterData(data: string) {
  const dataConvertida = data?.split("T")
  const reverterData = formatadorDeDatas(dataConvertida?.[0])

  return reverterData
}

export function formatadorDeHorarios(time: string) {

  let formatTime

  if (time?.includes('-')) {
    formatTime = time?.split('-').reverse().join('/')
  } else {
    formatTime = time?.split('/').reverse().join('/')
  }

  return formatTime
}

export function converterHorario(time: string) {
  const dataConvertida = time?.split("T")
  const reverterData = formatadorDeHorarios(dataConvertida?.[0])

  return reverterData
}

export const formatarTelefoneDigitado = (event: any) => {
  const valorDigitado = event.target.value
  const valorFormatado = valorDigitado.replace(/\D/g, "")
    .replace(/(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d)/, '$1-$2')
    .replace(/(-\d{4})\d+?$/, '$1')
  return event.target.value = valorFormatado
}

export const formatarCepDigitado = (event: any) => {
  const valorDigitado = event.target.value
  const valorFormatado = valorDigitado.replace(/\D/g, '')
    .replace(/(\d{5})(\d)/, '$1-$2')
    .replace(/(-\d{3})\d+?$/, '$1')

  return event.target.value = valorFormatado
}

export function converterHoras(horas: number, minutos: number) {
  let horaFormatada = horas.toString()
  let minutoFormatado = minutos.toString()
  if (horas < 10) {
    horaFormatada = "0" + horas.toString()
  }
  if (minutos < 10) {
    minutoFormatado = "0" + minutos.toString()
  }
  return (horaFormatada + minutoFormatado + "00")
}
