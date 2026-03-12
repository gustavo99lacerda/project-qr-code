import { useHooks } from '../../hooks/useHooks';
import { StyledFooter, TextoDireitosReservados } from './style.module';

export function Footer() {

  const { mediaQuery, translation } = useHooks()

  return (
    <StyledFooter
      $alignitens={mediaQuery}
      $height={mediaQuery}
      $padding={mediaQuery}
      $margin={mediaQuery}>
      <TextoDireitosReservados
        $fontsize={mediaQuery}> 
        {translation("footer.disclaimer")}
      </TextoDireitosReservados>
    </StyledFooter>
  )
}

export default Footer
