import { DesktopTimePicker } from "@mui/x-date-pickers";
import { Dayjs } from "dayjs";
import React from "react";
import { ContainerErros, TextField5, TextoErro, TextoTitulo } from "./styles";
import tokens from '../../theme/tokens.json'
import { useHooks } from "../../hooks/useHooks";

interface Props {
  onChange: (value: any, keyboardInputValue?: string | undefined) => void
  value: Dayjs | null
  titulo: string
}

export function TimePicker({
  onChange,
  value,
  titulo
}: Props) {

  const { mediaQuery, translation } = useHooks()

  return (
    <>
      <TextoTitulo
        propscolor={value?.isValid() ? tokens['token-neutralcolor-dark-500'] : tokens['token-dangercolor-medium']}
        $fontsize={mediaQuery}>
        {titulo}
      </TextoTitulo>
      <DesktopTimePicker
        ampm={false}
        value={value}
        onChange={onChange}
        renderInput={(params) => (
          <TextField5
            propsiconcolor={value?.isValid()
              ? tokens['token-brandcolor-primary-dark']
              : tokens['token-dangercolor-medium']}
            propsbordercolor={value?.isValid()
              ? "#0000003b"
              : tokens['token-dangercolor-medium']}
            {...params} />
        )} />
      {!value?.isValid() &&
        (
          <ContainerErros
            $margin={mediaQuery}>
            <TextoErro>{translation("validacao.campo_obrigatorio")}</TextoErro>
          </ContainerErros>
        )}
    </>
  )
}
