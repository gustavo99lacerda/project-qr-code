import React from 'react';
import {
  MuiThemeProvider,
  createTheme,
} from '@material-ui/core/styles';
import tokens from './tokens.json';

const estilo = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 960,
      lg: 1200,
      xl: 1920,
    },
  },
  overrides: {
    MuiButton: {
      root: {
        borderRadius: '8px'
      },
      containedSecondary: {
        color: tokens['token-brandcolor-primary-medium'],
        borderRadius: 12,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px 64px',
        '& .MuiButton-fullWidth': {
          padding: '20px 0',
        },
      },
    },
    MuiOutlinedInput: {
      root: {
        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          borderColor: "black"
        }
      }
    },
  },
});

interface Props {
  children: React.ReactNode;
}

const Tema = (props: Props) => {
  const { children } = props
  return (
    <MuiThemeProvider theme={estilo}>
      {children}
    </MuiThemeProvider>
  );
};

export default Tema;
