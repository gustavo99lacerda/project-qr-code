import { useHooks } from '../../hooks/useHooks';
import { BotaoComoFunciona, HeaderStyled } from './styles';
import br from '../../assets/flags/br.svg';
import en from '../../assets/flags/en.svg';
import es from '../../assets/flags/es.svg';
import { Button } from '@material-ui/core';
import { useTranslation } from 'react-i18next';

export function Header() {

  const { mediaQuery, translation } = useHooks()
  const { i18n, } = useTranslation()

  const mudarLinguagem = (language: string) => {
    i18n.changeLanguage(language)
  }

  const listLanguages = [
    { img: br, language: "pt-br" },
    { img: en, language: "en-GB" },
    { img: es, language: "es" },
  ]

  return (
    <HeaderStyled
      $height={mediaQuery}
      $padding={mediaQuery}
      $margin={mediaQuery}
    >
      <div>
        {listLanguages.map((language) => (
          <Button style={{ width: 40, height: 40 }} onClick={() => mudarLinguagem(language.language)}>
            <img src={language.img} />
          </Button>
        ))}
      </div>
      <BotaoComoFunciona
        onClick={() => document.getElementById('como-funciona')!.scrollIntoView()}
        $display={mediaQuery}>
        {translation("header.como_funciona")}
      </BotaoComoFunciona>
    </HeaderStyled>
  )
}

export default Header
