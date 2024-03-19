import React from 'react'
import { MaterialUiPickersDate } from '@material-ui/pickers/typings/date'
import tokens from '../../theme/tokens.json'
import { IconeErro } from '../UnformComponents/TextField/styles'
import { ContainerErros, KeyBoardDatePickerStyled, TextoErro, TextoTitulo } from './styles'
import { useHooks } from '../../hooks/useHooks'

interface Props {
  titulo?: string
  valid?: boolean
  className?: string
  name?: string
  disabledPast?: boolean
  value?: object | string | number | Date | null | undefined
  onChange: (date: MaterialUiPickersDate, value?: string | null | undefined) => void
  inputVariant?: "filled" | "outlined" | "standard"
  disable?: boolean
  placeholder?: string
  margin?: "dense" | "none" | "normal"
  disableInput?: boolean
  clearable?: boolean
  disableFuture?: boolean
  minDate?: object | string | number | Date | null | undefined
}

function ComponenteDatePicker({
  titulo,
  valid,
  name,
  onChange,
  inputVariant,
  disable,
  placeholder,
  margin,
  className,
  clearable,
  disableInput,
  disabledPast,
  value,
  disableFuture,
  minDate,
  ...rest
}: Props) {

  const { mediaQuery, translation } = useHooks()

  const languageDefault = navigator.language

  return (
    <>
      <TextoTitulo
        propscolor={valid ? tokens['token-neutralcolor-dark-500'] : tokens['token-dangercolor-medium']}
        $fontsize={mediaQuery}>
        {titulo}
      </TextoTitulo>
      <KeyBoardDatePickerStyled
        propsbordercolor={valid
          ? "#0000003b"
          : tokens['token-dangercolor-medium']}
        propsiconcolor={valid
          ? tokens['token-brandcolor-primary-dark']
          : tokens['token-dangercolor-medium']}
        name={name}
        helperText=""
        className={className}
        disablePast={disabledPast}
        margin={margin || "none"}
        fullWidth
        mask='__/__/____'
        format={languageDefault === 'en-GB' ? 'MM/dd/yyyy' : 'dd/MM/yyyy'}
        placeholder={placeholder || languageDefault === 'en-GB' ? "mm/dd/aaaa" :"dd/mm/aaaa" }
        value={value || null}
        onChange={onChange}
        variant="dialog"
        inputVariant={inputVariant}
        cancelLabel="CANCELAR"
        okLabel="CONFIRMAR"
        clearable={clearable}
        clearLabel="LIMPAR"
        disabled={disable}
        disableFuture={disableFuture}
        minDate={minDate}
        InputProps={{
          disabled: disableInput
        }}
        {...rest} />
      {!valid && (
        <ContainerErros
          $margin={mediaQuery}>
          <IconeErro />
          <TextoErro>{translation("validacao.campo_obrigatorio")}</TextoErro>
        </ContainerErros>
      )}
    </>
  )
}

export const MaterialDatePicker = React.memo(ComponenteDatePicker)
