import { useHooks } from '../../hooks/useHooks';
import { BotaoComoFunciona, HeaderStyled, ImgFlags } from './styles';
import br from '../../assets/flags/br.svg';
import en from '../../assets/flags/en.svg';
import es from '../../assets/flags/es.svg';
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
          <ImgFlags key={language.language} src={language.img} onClick={() => mudarLinguagem(language.language)} />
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
