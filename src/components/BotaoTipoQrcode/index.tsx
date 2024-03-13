import React from 'react';
import { FabStyled, Texto } from './styles';
import tokens from '../../theme/tokens.json'
import { useHooks } from '../../hooks/useHooks';

type Props = {
  texto: string
  icone: React.ReactNode
  selecionado: boolean
  onClick?: () => void
}

export function BotaoTipoQrcode({ texto, icone, onClick, selecionado }: Props) {

  const { mediaQuery } = useHooks()

  return (
    <FabStyled
      $fontsize={mediaQuery}
      $width={mediaQuery}
      $height={mediaQuery}
      style={{
        border: `1px solid ${selecionado
          ? tokens['token-brandcolor-primary-dark']
          : tokens['token-neutralcolor-light-500']}`,
      }}
      onClick={onClick}>
      {icone}
      <Texto
        $fontsize={mediaQuery}>
        {texto}
      </Texto>
    </FabStyled>
  )
}

export default BotaoTipoQrcode
