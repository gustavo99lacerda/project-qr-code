import { Grid } from '@material-ui/core';
import React from 'react';
import * as Yup from 'yup'
import { formatarTelefoneDigitado } from '../../helpers/helpers';
import { useHooks } from '../../hooks/useHooks';
import { setFormTelefone, updateFormSelecionado } from '../../redux/forms/action';
import TextFieldUnform from '../UnformComponents/TextField';
import { Botao, FormStyled, GridStyled, TextoInformativo } from './styles';
import { AccordionIconQrCode } from '../AccordeonIconQrCode';
import { setGerarIcon } from '../../redux/iconQrcode';

interface DadosTelefone {
  telefone: string
}

export function FormTelefone() {

  const { mediaQuery, translation, dispatch } = useHooks()
  const formRef = React.useRef<any | null>(null)

  const validacaoDeCampos = Yup.object().shape({
    telefone: Yup.string().required(translation("validacao.campo_obrigatorio"))
  })

  const gerarQrcode = async (dados: DadosTelefone) => {
    const { telefone } = dados
    formRef.current.setErrors({})
    try {
      await validacaoDeCampos.validate(dados, { abortEarly: false })
      const telefoneFormatado = telefone.replace(" ", "").replace("-", "")
      dispatch(updateFormSelecionado({ formSelecionado: "telefone" }))
      dispatch(setFormTelefone({ numero: telefoneFormatado }))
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
            titulo={translation("form_telefone.insira_numero")}
            name="telefone"
            variant="outlined"
            placeholder="(99) 9 9999-9999"
            onChange={(e) => formatarTelefoneDigitado(e)}
          />
        </Grid>
      </GridStyled>
      <TextoInformativo>
        {translation("form_telefone.info")}
      </TextoInformativo>
      <AccordionIconQrCode />
      <Botao
        type='submit'>
        {translation("botao.botao_gerar")}
      </Botao>
    </FormStyled>
  )
}
