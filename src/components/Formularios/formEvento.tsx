import { Grid } from '@material-ui/core';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { Dayjs } from 'dayjs';
import * as Yup from 'yup'
import React from 'react';
import { useHooks } from '../../hooks/useHooks';
import { MaterialDatePicker } from '../MaterialDatePicker';
import TextFieldUnform from '../UnformComponents/TextField';
import { Botao, FormStyled, GridStyled, TextoInformativo } from './styles';
import { TimePicker } from '../TimePicker';
import { converterData, converterHoras } from '../../helpers/helpers';
import { setFormEvento, updateFormSelecionado } from '../../redux/forms/action';
import { AccordionIconQrCode } from '../AccordeonIconQrCode';
import { setGerarIcon } from '../../redux/iconQrcode';

interface DadosEvento {
  nome: string
  local: string
}

export function FormEvento() {

  const { mediaQuery, translation, dispatch } = useHooks()
  const [dataInicio, setDataInicio] = React.useState(new Date())
  const [dataTermino, setDataTermino] = React.useState(new Date())
  const [horarioInicio, setHorarioInicio] = React.useState<Dayjs | null>(dayjs('0000-00-00T00:00:00'));
  const [horarioTermino, setHorarioTermino] = React.useState<Dayjs | null>(dayjs('0000-00-00T00:00:00'));
  const formRef = React.useRef<any | null>(null)

  const validacaoDeCampos = Yup.object().shape({
    nome: Yup.string().required(translation("validacao.campo_obrigatorio"))
  })

  const gerarQrcode = async (dados: DadosEvento) => {
    const { nome, local } = dados
    formRef.current.setErrors({})
    try {
      await validacaoDeCampos.validate(dados, { abortEarly: false })
      const dataInicioFormatada = converterData(dataInicio.toISOString()).split("/").reverse().join("").replace("/", "")
      const dataTerminoFormatada = converterData(dataTermino.toISOString()).split("/").reverse().join("").replace("/", "")
      const horarioInicioFormatado = converterHoras(horarioInicio!.hour(), horarioInicio!.minute())
      const horarioTerminoFormatado = converterHoras(horarioTermino!.hour(), horarioTermino!.minute())
      dispatch(updateFormSelecionado({ formSelecionado: "evento" }))
      dispatch(setFormEvento({
        dataInicio: dataInicioFormatada,
        dataTermino: dataTerminoFormatada,
        horarioInicio: horarioInicioFormatado,
        horarioTermino: horarioTerminoFormatado,
        local,
        nome
      }))
      dispatch(setGerarIcon(true))
    } catch (error) {
      if (error instanceof Yup.ValidationError) {
        const message: any = {}
        error.inner.forEach(err => {
          message[err.path!] = err.message
        })
        formRef.current.setErrors(message)
      }
    }
  }

  return (
    <FormStyled
      placeholder={""} 
      ref={formRef}
      $padding={mediaQuery}
      $gap={mediaQuery}
      $width={mediaQuery}
      $alignitens={mediaQuery}
      onSubmit={gerarQrcode}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <GridStyled
          container
          spacing={mediaQuery ? 3 : 2}>
          <Grid
            xs={12}
            item>
            <TextFieldUnform
              titulo={translation("form_evento.nome_evento")}
              name="nome"
              variant='outlined'
              placeholder={translation("form_evento.escreva_nome")}
            />
          </Grid>
          <Grid
            xs={12}
            item>
            <TextFieldUnform
              titulo={translation("form_evento.local_evento")}
              name="local"
              variant='outlined'
              placeholder={translation("form_evento.escreva_local")}
            />
          </Grid>
          <Grid
            xs={mediaQuery ? 5 : 12}
            item>
            <MaterialDatePicker
              valid
              titulo={translation("form_evento.data_inicio")}
              value={dataInicio}
              onChange={(data: any) => setDataInicio(data)}
              inputVariant="outlined" />
          </Grid>
          <Grid
            xs={mediaQuery ? 5 : 12}
            item>
            <TimePicker
              value={horarioInicio}
              titulo={translation("form_evento.horario_inicio")}
              onChange={(e) => setHorarioInicio(e)} />
          </Grid>
          <Grid
            xs={mediaQuery ? 5 : 12}
            item>
            <MaterialDatePicker
              valid
              minDate={dataInicio}
              titulo={translation("form_evento.data_termino")}
              value={dataTermino}
              onChange={(data: any) => setDataTermino(data)}
              inputVariant="outlined" />
          </Grid>
          <Grid
            xs={mediaQuery ? 5 : 12}
            item>
            <TimePicker
              value={horarioTermino}
              titulo={translation("form_evento.horario_termino")}
              onChange={(e) => setHorarioTermino(e)} />
          </Grid>
        </GridStyled>
      </LocalizationProvider>
      <TextoInformativo>
        {translation("form_evento.info")}
      </TextoInformativo>
      <AccordionIconQrCode />
      <Botao type='submit'>
        {translation("botao.botao_gerar")}
      </Botao>
    </FormStyled>
  )
}
