import React from 'react';
import { useHooks } from '../../hooks/useHooks';
import { BoxIcone, BoxQrcode, TextoDescricao, TextoTitulo } from './styles';

export function CardQrcode(props: { titulo?: string, texto?: string, icone?: React.ReactNode }) {

  const { titulo, texto, icone } = props
  const { mediaQuery } = useHooks()

  return (
    <BoxQrcode
      $padding={mediaQuery}
      $width={mediaQuery}
      $height={mediaQuery}>
      <BoxIcone
        $width={mediaQuery}
        $height={mediaQuery}
        $borderradius={mediaQuery}>
        {icone}
      </BoxIcone>
      <TextoTitulo
        $margin={mediaQuery}
        $fontsize={mediaQuery}>
        {titulo}
      </TextoTitulo>
      <TextoDescricao
        $width={mediaQuery}
        $margin={mediaQuery}
        $fontsize={mediaQuery}>
        {texto}
      </TextoDescricao>
    </BoxQrcode>
  )
}

export default CardQrcode
