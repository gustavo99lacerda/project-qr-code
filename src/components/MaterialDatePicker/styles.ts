import styled from 'styled-components'
import { KeyboardDatePicker } from "@material-ui/pickers"
import { Box } from '@material-ui/core'
import ErrorOutlineIcon from '@material-ui/icons/ErrorOutline'
import tokens from '../../theme/tokens.json'
import { IStyledProps } from '../../theme/styledProps'

interface Props {
  margin?: string
  width?: string
}

export const KeyBoardDatePickerStyled = styled(KeyboardDatePicker) <IStyledProps>`
    .MuiOutlinedInput-root{
      background: #FFFFFF;
      box-sizing: border-box;
      border-radius: 4px;
      height: 44px;
      font-size: 12px;
      padding: 15px;
    }
    .MuiSvgIcon-root {
      color: #043D94;
    }
    .MuiOutlinedInput-input {
      padding: 0px;
    }
    .MuiInputBase-input.Mui-disabled{
      color: #35424f;
      font-weight: 400;
      line-height: 136%;
    }
    .MuiInputAdornment-root {
      width: 100%;
      height: max-content;
      max-height: max-content;
      position: absolute;
      z-index: 1;
      left: 0;

      .MuiButtonBase-root {
        width: 100%;
        height: 100%;
        border-radius: 0;
        justify-content: flex-end;
      }
      .MuiIconButton-root{
        padding: 10px;
      }
    }
    .MuiInputAdornment-positionEnd {
      margin: 0px;
    }
`

export const Container = styled(Box) <Props>`
  display: flex;
  flex-direction: column;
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
export const TextoTitulo = styled.span<IStyledProps>`
  font-size: ${props => (props.$fontsize ? "16px" : "14px")};
  font-weight: 500;
  color: ${props => props.propscolor};
`
