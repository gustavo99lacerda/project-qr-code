import React from 'react';
import * as Yup from 'yup'
import { formatarCepDigitado, formatarTelefoneDigitado } from '../../helpers/helpers';
import { useHooks } from '../../hooks/useHooks';
import { setFormVcard, updateFormSelecionado } from '../../redux/forms/action';
import TextFieldUnform from '../UnformComponents/TextField';
import { IForms } from './interfaceForms';
import { Botao, FormStyled, GridStyled, TextoInformativo } from './styles';
import { AccordionIconQrCode } from '../AccordeonIconQrCode';
import { setGerarIcon } from '../../redux/iconQrcode';

interface DadosVcard {
  nome: string
  sobrenome: string
  email: string
  telefone: string
  empresa: string
  cargo: string
  endereco: string
  cidade: string
  cep: string
}

export function FormVcard() {

  const { mediaQuery, translation, dispatch } = useHooks()
  const formRef = React.useRef<any | null>(null)

  const listaCampos: Array<IForms> = [
    { titulo: translation("form_vcard.nome"), name: "nome", placeholder: translation("form_vcard.escreva_nome"), variant: "outlined", ocupacao: mediaQuery ? 6 : 12 },
    { titulo: translation("form_vcard.sobrenome"), name: "sobrenome", placeholder: translation("form_vcard.escreva_sobrenome"), variant: "outlined", ocupacao: mediaQuery ? 6 : 12 },
    { titulo: translation("form_vcard.email"), name: "email", placeholder: translation("form_vcard.escreva_email"), variant: "outlined", ocupacao: mediaQuery ? 6 : 12 },
    {
      titulo: translation("form_vcard.telefone"),
      name: "telefone",
      placeholder: "(99) 9 9999-9999",
      variant: "outlined",
      ocupacao: mediaQuery ? 6 : 12,
      onChange: (e: any) => formatarTelefoneDigitado(e)
    },
    { titulo: translation("form_vcard.empresa"), name: "empresa", placeholder: translation("form_vcard.escreva_empresa"), variant: "outlined", ocupacao: 12 },
    { titulo: translation("form_vcard.cargo"), name: "cargo", placeholder: translation("form_vcard.escreva_cargo"), variant: "outlined", ocupacao: 12 },
    { titulo: translation("form_vcard.endereco"), name: "endereco", placeholder: translation("form_vcard.escreva_endereco"), variant: "outlined", ocupacao: 12 },
    { titulo: translation("form_vcard.cidade"), name: "cidade", placeholder: translation("form_vcard.escreva_cidade"), variant: "outlined", ocupacao: mediaQuery ? 6 : 12 },
    { titulo: translation("form_vcard.cep"), name: "cep", placeholder: "99999-999", variant: "outlined", ocupacao: mediaQuery ? 6 : 12, onChange: (e: any) => formatarCepDigitado(e) },
  ]

  const validacaoDeCampos = Yup.object().shape({
    nome: Yup.string().required(translation("validacao.campo_obrigatorio")),
    telefone: Yup.string().required(translation("validacao.campo_obrigatorio")),
    email: Yup.string().email(translation("validacao.email_invalido"))
  })

  const gerarQrcode = async (dados: DadosVcard) => {
    const { nome, sobrenome, email, telefone, empresa, cargo, endereco, cidade, cep } = dados
    formRef.current.setErrors({})
    try {
      await validacaoDeCampos.validate(dados, { abortEarly: false })
      dispatch(updateFormSelecionado({ formSelecionado: "vcard" }))
      dispatch(setFormVcard({ cargo, cep, cidade, email, empresa, endereco, nome, sobrenome, telefone }))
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
      $padding={mediaQuery}
      $alignitens={mediaQuery}
      onSubmit={gerarQrcode}>
      <GridStyled
        container
        spacing={mediaQuery ? 3 : 0}
        gap={mediaQuery ? "0px" : '16px 0px'}>
        {listaCampos.map((item) => (
          <GridStyled
            $gap={mediaQuery}
            key={item.name}
            item
            xs={item.ocupacao}>
            <TextFieldUnform
              onChange={item.onChange}
              titulo={item.titulo}
              name={item.name}
              variant={item.variant}
              placeholder={item.placeholder}
            />
          </GridStyled>
        ))}
      </GridStyled>
      <TextoInformativo>
        {translation("form_vcard.info")}
      </TextoInformativo>
      <AccordionIconQrCode />
      <Botao
        type='submit'>
        {translation("botao.botao_gerar")}
      </Botao>
    </FormStyled>
  )
}
