import styled from 'styled-components'
import { Box, TextField } from '@material-ui/core'
import ErrorOutlineIcon from '@material-ui/icons/ErrorOutline'
import tokens from "../../../theme/tokens.json"
import { IStyledProps } from '../../../theme/styledProps'

interface Props {
  margin?: string
  width?: string
}

export const Container = styled(Box) <Props>`
  display: flex;
  flex-direction: column;
`

export const StyledTextField = styled(TextField)`
  .MuiInputBase-input {
    padding: 15px;
    font-size: 12px;
    background-color: white;
  }
  &.MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline{
    border-color: black;
  }
`

export const ContainerErros = styled(Box) <IStyledProps>`
  display: flex;
  margin-bottom: ${props => (props.$margin ? "6px" : "4px")};
`

export const TextoErro = styled.span`
  margin-left: 5px;
  color: ${tokens['token-dangercolor-medium']};
  font-weight: 300;
  font-size: 14px;
  line-height: 136%;
`

export const IconeErro = styled(ErrorOutlineIcon)`
  &.MuiSvgIcon-root {
    color: ${tokens['token-dangercolor-medium']};
    height: 20px;
    width: 20px;
  }
`
export const TextoTitulo = styled.label<IStyledProps>`
  font-size: 16px;
  font-weight: 500;
  color: ${props => props.propscolor};
  margin: ${props => props.margin || "0 0 8px 0"};
`
