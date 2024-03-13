import { Box, Button } from '@material-ui/core'
import styled from 'styled-components'
import { IStyledProps } from '../../theme/styledProps'
import tokens from '../../theme/tokens.json'

export const HeaderStyled = styled.header<IStyledProps>`
  min-height: ${props => (props.$height ? "72px" : "64px")};
  align-items: center;
  padding: ${props => (props.$padding ? "0px 198px 0px 160px" : "0px 0px 0px 24px")};
  display: flex;
  flex-direction: row;
  width: 100%;
  height: 64px;
  justify-content: space-between;
  background-color: ${tokens['token-neutralcolor-light-100']};
`
export const BoxIconeTitulo = styled(Box) <IStyledProps>`
  display: flex;
  flex-direction: row;
  align-items: center;
`

export const TextoTitulo = styled.span <IStyledProps>`
  margin:  ${props => (props.$margin ? "0px 0px 0px 6.5px" : "0px 0px 0px 4.5px")};
  font-size: ${props => (props.$fontsize ? "20px" : "15px")};
  color: ${tokens['token-brandcolor-primary-dark']};
  font-weight: 600;
`

export const BotaoComoFunciona = styled(Button) <IStyledProps>`
  &.MuiButton-root{
    font-weight: 500;
    font-size: 14px;
    text-transform: none;
    width: 176px;
    height: 38px;
    border-radius: 4px;
    display: ${props => (props.$display ? "flex" : "none")};
    background-color: ${tokens['token-brandcolor-primary-dark']};
    color: ${tokens['token-neutralcolor-light-100']};
    :hover{
      background-color: ${tokens['token-brandcolor-primary-dark']};
    }
  }
`
