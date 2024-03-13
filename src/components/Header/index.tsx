import { useHooks } from '../../hooks/useHooks';
import { BotaoComoFunciona, HeaderStyled } from './styles';

export function Header() {

  const { mediaQuery, translation } = useHooks()

  return (
    <HeaderStyled
      $height={mediaQuery}
      $padding={mediaQuery}
      $margin={mediaQuery}
    >
      <BotaoComoFunciona
        onClick={() => document.getElementById('como-funciona')!.scrollIntoView()}
        $display={mediaQuery}>
        {translation("header.como_funciona")}
      </BotaoComoFunciona>
    </HeaderStyled>
  )
}

export default Header
