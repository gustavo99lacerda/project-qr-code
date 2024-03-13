import { Grid } from '@material-ui/core';
import React from 'react';
import * as Yup from 'yup'
import { useHooks } from '../../hooks/useHooks';
import { setFormUrl, updateFormSelecionado } from '../../redux/forms/action';
import TextFieldUnform from '../UnformComponents/TextField';
import { Botao, FormStyled, GridStyled, TextoInformativo } from './styles';
import { AccordionIconQrCode } from '../AccordeonIconQrCode';
import { setGerarIcon } from '../../redux/iconQrcode';

interface DadosUrl {
  url: string
}

export function FormUrl() {

  const { mediaQuery, translation, dispatch } = useHooks()
  const formRef = React.useRef<any | null>(null)

  const validacaoDeCampos = Yup.object().shape({
    url: Yup.string().required(translation("validacao.campo_obrigatorio"))
  })

  const gerarQrcode = async (dados: DadosUrl) => {
    const { url } = dados
    formRef.current.setErrors({})

    try {
      await validacaoDeCampos.validate(dados, { abortEarly: false })
      dispatch(updateFormSelecionado({ formSelecionado: "url" }))
      dispatch(setFormUrl({ conteudo: url }))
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
      $gap={mediaQuery}
      $width={mediaQuery}
      $alignitens={mediaQuery}
      $padding={mediaQuery}
      onSubmit={gerarQrcode}>
      <GridStyled
        gap={mediaQuery ? "0px" : '16px 0px'}
        container
        spacing={mediaQuery ? 3 : 0}>
        <Grid item xs={12}>
          <TextFieldUnform
            titulo={translation("form_url.insira_url")}
            placeholder={translation("form_url.url_compartilhar")}
            name='url'
            variant='outlined' />
        </Grid>
      </GridStyled>
      <TextoInformativo>
        {translation("form_url.info")}
      </TextoInformativo>
      <AccordionIconQrCode />
      <Botao
        type='submit'>
        {translation("botao.botao_gerar")}
      </Botao>
    </FormStyled>
  )
}
