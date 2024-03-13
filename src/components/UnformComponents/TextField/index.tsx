import React, { ChangeEvent, ReactNode, useEffect, useRef } from 'react'
import { useField } from '@unform/core'
import { InputAdornment } from '@material-ui/core'
import { Container, ContainerErros, IconeErro, StyledTextField, TextoErro, TextoTitulo } from './styles'
import { useHooks } from '../../../hooks/useHooks'
import tokens from "../../../theme/tokens.json"

type Props = {
  titulo?: string;
  value?: string;
  disabled?: boolean;
  name: string;
  label?: string;
  placeholder?: string;
  variant?: "standard" | "filled" | "outlined";
  type?: string;
  onChange?: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  hasIcon?: boolean;
  icon?: ReactNode;
  className?: string;
  defaultValue?: string | null;
  size?: "small" | "medium";
}

export function TextFieldUnform({ titulo, value, disabled, name, label, variant, type, onChange, hasIcon, icon, className, defaultValue, size, placeholder, ...rest }: Props) {

  const inputRef = useRef<HTMLInputElement>(null)
  const materialInputRef = useRef<any | null>(null);
  const { fieldName, registerField, error } = useField(name)

  const { mediaQuery } = useHooks()

  useEffect(() => {
    registerField({
      name: fieldName,
      ref: inputRef.current,
      path: 'value',
      setValue(ref: any, value: any) {
        ref.value = value;
        materialInputRef.current
          .querySelector("label")
          .classList.add("MuiFormLabel-filled", "MuiInputLabel-shrink");
      }
    })
  }, [fieldName, registerField])

  return (
    <Container>
      {titulo && (
        <TextoTitulo
          propscolor={error ? tokens['token-dangercolor-medium'] : tokens['token-neutralcolor-dark-500']}
          $fontsize={mediaQuery}>
          {titulo}
        </TextoTitulo>
      )}
      <StyledTextField
        value={value}
        disabled={disabled}
        variant={variant}
        type={type}
        label={label}
        inputRef={inputRef}
        ref={materialInputRef}
        error={!!error}
        defaultValue={defaultValue}
        onChange={onChange}
        size={size}
        InputProps={{
          endAdornment: (
            hasIcon === true && (
              <InputAdornment position="end">
                {icon}
              </InputAdornment>
            )
          ),
        }}
        className={className}
        placeholder={placeholder}
        {...rest}
      />
      {error && (
        <ContainerErros
          $margin={mediaQuery}>
          <IconeErro />
          <TextoErro>{error}</TextoErro>
        </ContainerErros>
      )}
    </Container>
  )
}

export default TextFieldUnform;
