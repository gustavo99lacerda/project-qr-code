import styled from 'styled-components'
import { Box } from '@material-ui/core';
import TextField from '@mui/material/TextField';
import ErrorOutlineIcon from '@material-ui/icons/ErrorOutline'
import { IStyledProps } from '../../theme/styledProps'
import tokens from '../../theme/tokens.json'

export const TextoTitulo = styled.span<IStyledProps>`
  font-size: ${props => (props.$fontsize ? "16px" : "14px")};
  font-weight: 500;
  color: ${props => props.propscolor};
`

export const TextField5 = styled(TextField) <IStyledProps>`
  &.MuiTextField-root{
    width: 100%;
  }

  .MuiInputBase-root{
    padding: 14px;
    background: #FFFFFF;
    box-sizing: border-box;
    border-radius: 4px;
    height: 44px;
    font-size: 12px;
    padding-right: 0px;
    padding-left: 0px;
  }

  .MuiInputAdornment-root {
    width: 100%;
    height: max-content;
    max-height: max-content;
    position: absolute;
    z-index: 1;
    left: 0;
    margin-left: 0px;

    .MuiButtonBase-root {
      width: 100%;
      height: 100%;
      border-radius: 0;
      justify-content: flex-end;
    }
  }

  .MuiButtonBase-root-MuiIconButton-root{
    background: #FFFFFF;
  }
  .MuiInputBase-root-MuiOutlinedInput-root{
    padding: 0px;
    background: #FFFFFF;
  }
  .MuiInputBase-root-MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline{
    border-color: ${props => (props.propsbordercolor)};
  }
  .MuiSvgIcon-root{
    color: ${props => (props.propsiconcolor)};
  }
  .MuiOutlinedInput-root.Mui-error .MuiOutlinedInput-notchedOutline {
    border-color: #BB0A30;
  }
  .MuiOutlinedInput-notchedOutline{
    border-color: ${props => (props.propsbordercolor)};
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
