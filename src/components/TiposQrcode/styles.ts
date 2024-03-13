import { Box } from '@material-ui/core'
import styled from 'styled-components'
import { IStyledProps } from '../../theme/styledProps'
import tokens from '../../theme/tokens.json'

export const Container = styled(Box)<IStyledProps>`
  &.MuiBox-root{
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    padding: ${props => (props.$padding ? "80px 0px 112px 0px" : "0px")};
  }
`
export const TextoTitulo = styled.span<IStyledProps>`
  margin: ${props => (props.$margin ? "0px 0px 80px 0px" : "24px 0px 16px 0px")};
  font-size: ${props => (props.$fontsize ? "24px" : "16px")};
  font-weight: 500;
  color: ${tokens['token-neutralcolor-dark-600']};
`

export const Content = styled.div<IStyledProps>`
  display: flex;
  flex-wrap: ${props => (props.$flexwrap && "wrap")};
  justify-content: ${props => (props.$justifycontent && "center")};
  overflow-x: auto;
  align-items: center;
  width: ${props => (props.$width ? "908px" : "100%")};
  padding: ${props => (props.$padding && "0px 24px 40px 24px")};
  gap: ${props => (props.$gap ? "58px" : "16px")};
  ::-webkit-scrollbar{
    display: none;
  }
`
