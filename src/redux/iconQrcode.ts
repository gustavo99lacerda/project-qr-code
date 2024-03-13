import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import noIcon from '../assets/iconsLogotipo/noIcon.svg'
import whatsApp from '../assets/iconsLogotipo/whatsapp.svg'
import youTube from '../assets/iconsLogotipo/youtube.svg'

interface IIconQrcode {
  img: string
  imgAGerar: string
  uploadsImgs: Array<{ alt: string, src: string }>
  gerarIcon?: boolean
}

const initialState: IIconQrcode = {
  img: "",
  imgAGerar: "",
  uploadsImgs: [
    { alt: "Sem icone", src: noIcon },
    { alt: "WhatsApp", src: whatsApp },
    { alt: "YouTube", src: youTube }
  ],
  gerarIcon: false
}

const sliceIconQrcode = createSlice({
  name: "iconQrcode",
  initialState,
  reducers: {
    setIconQrcode(state, action: PayloadAction<string>) {
      return {
        ...state,
        img: action.payload,
      }
    },
    setUploadImgs(state, action: PayloadAction<{ alt: string, src: string }>) {
      return {
        ...state,
        uploadsImgs: state.uploadsImgs.concat(action.payload)
      }
    },
    setGerarIcon(state, action: PayloadAction<boolean>) {
      return {
        ...state,
        img: "",
        imgAGerar: state.img,
        gerarIcon: action.payload
      }
    }
  }
})

export const {
  setIconQrcode,
  setUploadImgs,
  setGerarIcon
} = sliceIconQrcode.actions

export default sliceIconQrcode.reducer
