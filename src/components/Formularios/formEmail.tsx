import { Grid } from '@material-ui/core';
import React from 'react';
import * as Yup from 'yup'
import { useHooks } from '../../hooks/useHooks';
import { setFormEmail, updateFormSelecionado } from '../../redux/forms/action';
import TextFieldUnform from '../UnformComponents/TextField';
import { IForms } from './interfaceForms';
import { Botao, FormStyled, GridStyled, TextoInformativo } from './styles';
import { AccordionIconQrCode } from '../AccordeonIconQrCode';
import { setGerarIcon } from '../../redux/iconQrcode';

interface DadosEmail {
  destinatario: string
  assunto: string
  mensagem: string
}

export function FormEmail() {

  const { mediaQuery, translation, dispatch } = useHooks()
  const formRef = React.useRef<any | null>(null)

  const listaCampos: Array<IForms> = [
    { titulo: translation("form_email.enviar"), name: "destinatario", placeholder: translation("form_email.escreva_endereco"), variant: "outlined", ocupacao: 12 },
    { titulo: translation("form_email.assunto"), name: "assunto", placeholder: translation("form_email.escreva_assunto"), variant: "outlined", ocupacao: 12 },
    { titulo: translation("form_email.mensagem"), name: "mensagem", placeholder: translation("form_email.escreva_mensagem"), variant: "outlined", ocupacao: 12 },
  ]

  const validacaoDeCampos = Yup.object().shape({
    destinatario: Yup.string().email(translation("validacao.email_invalido")).required(translation("validacao.campo_obrigatorio"))
  })

  const gerarQrcode = async (dados: DadosEmail) => {
    const { destinatario, assunto, mensagem } = dados
    formRef.current.setErrors({})
    try {
      await validacaoDeCampos.validate(dados, { abortEarly: false })
      dispatch(updateFormSelecionado({ formSelecionado: "email" }))
      dispatch(setFormEmail({ assunto, destinatario, mensagem }))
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
      $alignitens={mediaQuery}
      $width={mediaQuery}
      onSubmit={gerarQrcode}>
      <GridStyled
        container
        gap={mediaQuery ? "0px" : '16px 0px'}
        spacing={mediaQuery ? 3 : 0}>
        {listaCampos.map((item) => (
          <Grid
            item
            key={item.name}
            xs={item.ocupacao}>
            <TextFieldUnform
              titulo={item.titulo}
              name={item.name}
              variant={item.variant}
              placeholder={item.placeholder}
            />
          </Grid>
        ))}
      </GridStyled>
      <TextoInformativo>
        {translation("form_email.info")}
      </TextoInformativo>
      <AccordionIconQrCode />
      <Botao
        type='submit'>
        {translation("botao.botao_gerar")}
      </Botao>
    </FormStyled>
  )
}
