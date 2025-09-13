import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {createTheme, CssBaseline, ThemeProvider} from "@mui/material";
import {ConfirmProvider} from "@/components/ConfirmProvider.tsx";

const queryClient = new QueryClient();

const theme = createTheme({
    components: {
        MuiButton: {styleOverrides: {root: {textTransform: "none"}}},
        MuiPopover: {defaultProps: {elevation: 1}},
        MuiCard: {defaultProps: {elevation: 0}},
    },
    shape: {borderRadius: 16},
    colorSchemes: {
        dark: true,
    },
});

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <QueryClientProvider client={queryClient}>
            <ThemeProvider theme={theme}>
                <CssBaseline/>
                <ConfirmProvider>
                    <App/>
                </ConfirmProvider>
            </ThemeProvider>
        </QueryClientProvider>
    </StrictMode>,
)
