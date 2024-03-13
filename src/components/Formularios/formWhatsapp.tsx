import { Grid } from '@material-ui/core';
import React from 'react';
import * as Yup from 'yup'
import { formatarTelefoneDigitado } from '../../helpers/helpers';
import { useHooks } from '../../hooks/useHooks';
import { setFormWhatsapp, updateFormSelecionado } from '../../redux/forms/action';
import TextFieldUnform from '../UnformComponents/TextField';
import { Botao, FormStyled, GridStyled, TextoInformativo } from './styles';
import { AccordionIconQrCode } from '../AccordeonIconQrCode';
import { setGerarIcon } from '../../redux/iconQrcode';

interface DadosWhatsapp {
  numero: string
  mensagem: string
}

export function FormWhatsapp() {

  const { mediaQuery, translation, dispatch } = useHooks()
  const formRef = React.useRef<any | null>(null)

  const validacaoDeCampos = Yup.object().shape({
    numero: Yup.string().required(translation("validacao.campo_obrigatorio"))
  })

  const gerarQrcode = async (dados: DadosWhatsapp) => {
    const { numero, mensagem } = dados
    formRef.current.setErrors({})
    try {
      await validacaoDeCampos.validate(dados, { abortEarly: false })
      const numeroFormatado = numero.replace(" ", "")
      dispatch(updateFormSelecionado({ formSelecionado: "whatsapp" }))
      dispatch(setFormWhatsapp({ numero: numeroFormatado, mensagem }))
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
      $width={mediaQuery}
      $alignitens={mediaQuery}
      $padding={mediaQuery}
      ref={formRef}
      onSubmit={gerarQrcode}>
      <GridStyled
        container
        gap={mediaQuery ? "0px" : '16px 0px'}
        spacing={mediaQuery ? 3 : 0}>
        <Grid item xs={12}>
          <TextFieldUnform
            titulo={translation("form_whatsapp.insira_numero")}
            onChange={(e) => formatarTelefoneDigitado(e)}
            placeholder='(99) 9 9999-9999'
            name='numero'
            variant='outlined' />
        </Grid>
        <Grid item xs={12}>
          <TextFieldUnform
            titulo={translation("form_whatsapp.mensagem")}
            placeholder={translation("form_whatsapp.escreva_mensagem")}
            name='mensagem'
            variant='outlined' />
        </Grid>
      </GridStyled>
      <TextoInformativo>
        {translation("form_whatsapp.info")}
      </TextoInformativo>
      <AccordionIconQrCode />
      <Botao
        type='submit'>
        {translation("botao.botao_gerar")}
      </Botao>
    </FormStyled>
  )
}
