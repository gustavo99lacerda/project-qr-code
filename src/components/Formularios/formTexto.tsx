import { Grid } from '@material-ui/core';
import React from 'react';
import * as Yup from 'yup'
import { useHooks } from '../../hooks/useHooks';
import { setFormTexto, updateFormSelecionado } from '../../redux/forms/action';
import TextFieldUnform from '../UnformComponents/TextField';
import { Botao, FormStyled, GridStyled, TextoInformativo } from './styles';
import { AccordionIconQrCode } from '../AccordeonIconQrCode';
import { setGerarIcon } from '../../redux/iconQrcode';

interface DadosTexto {
  texto: string
}

export function FormTexto() {

  const { mediaQuery, translation, dispatch } = useHooks()
  const formRef = React.useRef<any | null>(null)

  const validacaoDeCampos = Yup.object().shape({
    texto: Yup.string().required(translation("validacao.campo_obrigatorio"))
  })

  const gerarQrcode = async (dados: DadosTexto) => {
    const { texto } = dados
    formRef.current.setErrors({})
    try {
      await validacaoDeCampos.validate(dados, { abortEarly: false })
      dispatch(updateFormSelecionado({ formSelecionado: "texto" }))
      dispatch(setFormTexto({ conteudo: texto }))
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
        container
        spacing={mediaQuery ? 3 : 0}
        gap={mediaQuery ? "0px" : '16px 0px'}>
        <Grid item xs={12}>
          <TextFieldUnform
            titulo={translation("form_texto.insira_texto")}
            type="text"
            placeholder={translation("form_texto.escreva_texto")}
            name='texto'
            variant='outlined' />
        </Grid>
      </GridStyled>
      <TextoInformativo>
        {translation("form_texto.info")}
      </TextoInformativo>
      <AccordionIconQrCode />
      <Botao type='submit'>
        {translation("botao.botao_gerar")}
      </Botao>
    </FormStyled>
  )
}
