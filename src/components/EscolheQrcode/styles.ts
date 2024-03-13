import { Box, Button, MenuItem } from '@material-ui/core'
import styled from 'styled-components'
import { Form } from '@unform/web'
import { IStyledProps } from '../../theme/styledProps'
import tokens from '../../theme/tokens.json'

export const Container = styled(Box) <IStyledProps>`
  &.MuiBox-root{
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    padding: ${props => (props.$padding ? "24px 0px 0px 0px" : "0px")};
  }
`
export const TextoTitulo = styled.h1<IStyledProps>`
  margin: ${props => (props.$margin ? "0px 0px 28px 0px" : "24px 0px 16px 0px")};
  font-size: ${props => (props.$fontsize ? "20px" : "16px")};
  font-weight: 500;
  color: ${tokens['token-neutralcolor-dark-600']};
`

export const Content = styled(Box) <IStyledProps>`
  &.MuiBox-root{
    justify-content: space-between;
    display: flex;
    flex-direction: ${props => (props.$flexdirection ? "row" : "column")};
    width: 100%;
    padding: ${props => (props.$padding ? "0px 160px 0px 160px" : "0px 0px 0px 0px")};
  }
`

export const BoxBotoesForms = styled(Box) <IStyledProps>`
  &.MuiBox-root{
    max-width: ${props => (props.$width ? "640px" : "100%")};
    display: flex;
    flex-direction: column;
    padding: ${props => (props.$padding ? "0px 0px 75px 0px" : "0px 24px 40px 24px")};
  }
`

export const BoxBotoes = styled.div<IStyledProps>`
  padding: ${props => (props.$padding ? "0px 0px 40px 0px" : "0px 0px 12px 0px")};
  overflow-x: auto;
  display: flex;
  flex-wrap: ${props => (props.$flexwrap && "wrap")};
  justify-content: space-between;
  gap: ${props => (props.$gap ? "16px 0px" : "0px 16px")};
  margin: 0 0 24px 0;

  &::-webkit-scrollbar {
    width: 100%;
    height: 6px;
  }

  &::-webkit-scrollbar-track {
    background: #D9D9D9;
    border-radius: 8px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #041D5D;
    border-radius: 8px;
    border: 3px solid transparent;
  }
`

export const BoxQrcodeBotao = styled(Box) <IStyledProps>`
  &.MuiBox-root{
    align-items: center;
    margin: ${props => (props.$margin ? "55px 0px 0px 0px" : "0px 0px 0px 0px")};
    display: flex;
    flex-direction: column;
  }
`

export const DivQrcode = styled.div <IStyledProps>`
  align-items: center;
  justify-content: center;
  display: flex;
  background-color: white;
  height: ${props => (props.$height ? "216px" : "192px")};
  width: ${props => (props.$width ? "216px" : "192px")};
`

export const FormStyled = styled(Form)`
  width: 100%;
`
export const BotaoDownloadQrcode = styled(Button) <IStyledProps>`
  &.MuiButton-root:hover,
  &.MuiButton-root{
    margin: ${props => (props.$margin ? "16px 0px 0px 0px" : "16px 0px 48px 0px")};
    text-transform: none;
    justify-content: space-between;
    font-weight: 500;
    border-radius: 4px;
    padding: ${props => (props.$padding ? "0px 55px 0px 55px" : "0px 35px 0px 35px")};
    height: ${props => (props.$height ? "38px" : "47px")};
    width: ${props => (props.$width ? "251px" : "202px")};
    background-color: ${tokens['token-brandcolor-primary-dark']};
    color: ${tokens['token-neutralcolor-light-100']};

    svg path,
    svg {
      fill: #fff;
    }
  }
  &.MuiButtonBase-root.Mui-disabled{
    background: #AEC3D2;
    border-radius: 4px;
    color: #4D5C6C;

    svg path,
    svg {
      fill: #4D5C6C;
    }
  }
`
export const MenuItemStyled = styled(MenuItem) <IStyledProps>`
  &.MuiButtonBase-root{
    font-weight: 500;
    font-size: 14px;
    min-width: 274px;
    color: ${tokens['token-neutralcolor-dark-400']};
  }
  svg {
    margin-right: 12px;
  }
  svg path{
      fill: ${tokens['token-neutralcolor-dark-400']};
    }
`
