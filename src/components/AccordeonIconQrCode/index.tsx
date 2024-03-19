import { ChangeEvent, useState } from "react";
import { AccordionDetails, AccordionSummary, IconButton } from "@material-ui/core";
import { ExpandMore } from '@material-ui/icons'
import ImageOutlinedIcon from '@material-ui/icons/ImageOutlined';
import * as S from './styles'
import { useSelector } from "react-redux";
import { setIconQrcode, setUploadImgs } from "../../redux/iconQrcode";
import { useHooks } from "../../hooks/useHooks";
import { RootState } from "../../redux/store";

export function AccordionIconQrCode() {

  const { dispatch, translation } = useHooks()

  const { iconQrcode } = useSelector((state: RootState) => state)

  const [imgSelecionada, setImgSelecionada] = useState<number | null>(null)

  const uploadImage = (event: ChangeEvent<HTMLInputElement>) => {
    imageToBase64(event.target.files![0], (img) => {
      dispatch(setIconQrcode(img))
      dispatch(setUploadImgs({ alt: "Imagem enviada", src: img }))
      setImgSelecionada(iconQrcode.uploadsImgs.length)
    })
  }

  const setStandardImage = (index: number) => {
    setImgSelecionada(index)
    if (index === 0) {
      dispatch(setIconQrcode(""))
    } else {
      fetch(iconQrcode.uploadsImgs[index].src)
      .then(response => response.blob())
      .then(blob => {
        imageToBase64(blob, (img) => {
          dispatch(setIconQrcode(img))
        })
      })
    }
  }

  const imageToBase64 = (img: Blob, callBack: (base64: string) => void) => {
    const reader = new FileReader()

    reader.readAsDataURL(img)

    reader.onload = () => {
      if (img && reader.result) {
        callBack(reader.result as string)
      }
    }
  }

  return (
    <S.SAccordion>
      <AccordionSummary
        expandIcon={<ExpandMore />}
      >
        <ImageOutlinedIcon />
        <span className="title">{translation("logotipo")}</span>
      </AccordionSummary>
      <AccordionDetails >
        <div className="content-infos">
          <div className="text-infos">
            <span className="info-one">{translation("upload_logo")}</span>
            <span className="info-two">{translation("somente_arquivos")}</span>
          </div>
          <div className="content-input">
            <label htmlFor="up-img">
            {translation("upload_imagem")}
            </label>
            <input
              accept=".jpg,.jpeg,.svg,.png,.ico"
              type="file"
              id="up-img"
              onChange={uploadImage}
            />
          </div>
        </div>
        <div className="content-img-standard">
          <span>{translation("escolha_imagens")}</span>
          <div className="icons-standard">
            {iconQrcode.uploadsImgs.map((item, index) => (
              <IconButton
                key={index}
                onClick={() => setStandardImage(index)}
                className={imgSelecionada === index ? "selected" : "not-selected"}
              >
                <img src={item.src} alt={item.alt} />
              </IconButton>
            ))}
          </div>
        </div>
      </AccordionDetails>
    </S.SAccordion>
  )
}
