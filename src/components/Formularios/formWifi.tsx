import { Grid } from '@material-ui/core';
import React from 'react';
import * as Yup from 'yup'
import { useHooks } from '../../hooks/useHooks';
import { setFormWifi, updateFormSelecionado } from '../../redux/forms/action';
import TextFieldUnform from '../UnformComponents/TextField';
import { Botao, FormStyled, GridStyled, TextoInformativo } from './styles';
import { AccordionIconQrCode } from '../AccordeonIconQrCode';
import { setGerarIcon } from '../../redux/iconQrcode';

interface DadosWifi {
  nome: string
  senha: string
}

export function FormWifi() {

  const { mediaQuery, translation, dispatch } = useHooks()
  const formRef = React.useRef<any | null>(null)

  const validacaoDeCampos = Yup.object().shape({
    nome: Yup.string().required(translation("validacao.campo_obrigatorio"))
  })

  const gerarQrcode = async (dados: DadosWifi) => {
    const { nome, senha } = dados
    formRef.current.setErrors({})
    try {
      await validacaoDeCampos.validate(dados, { abortEarly: false })
      dispatch(updateFormSelecionado({ formSelecionado: "wifi" }))
      dispatch(setFormWifi({ nome, senha }))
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
      $width={mediaQuery}
      $gap={mediaQuery}
      $alignitens={mediaQuery}
      $padding={mediaQuery}
      onSubmit={gerarQrcode}>
      <GridStyled
        container
        spacing={mediaQuery ? 3 : 0}
        gap={mediaQuery ? "0px" : '16px 0px'}>
        <Grid item xs={12}>
          <TextFieldUnform
            titulo={translation("form_wifi.nome_rede")}
            name="nome"
            variant="outlined"
            placeholder={translation("form_wifi.escreva_nome")}
          />
        </Grid>
        <Grid item xs={12}>
          <TextFieldUnform
            titulo={translation("form_wifi.senha")}
            name="senha"
            variant="outlined"
            placeholder={translation("form_wifi.escreva_senha")}
          />
        </Grid>
      </GridStyled>
      <TextoInformativo>
        {translation("form_wifi.info")}
      </TextoInformativo>
      <AccordionIconQrCode />
      <Botao
        type='submit'>
        {translation("botao.botao_gerar")}
      </Botao>
    </FormStyled>
  )
}
