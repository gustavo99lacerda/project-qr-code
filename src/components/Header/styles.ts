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
export const ImgFlags = styled.img`
    width: 65px;
    height: 45px;
    margin-right: 16px;
    cursor: pointer;
`