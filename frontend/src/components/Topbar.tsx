import {AppBar, Box, Toolbar, Typography} from "@mui/material";
import {ThemeToggle} from "@/components/ThemeToggle.tsx";

export function Topbar() {
    return (
        <Box sx={{flexGrow: 1}}>
            <AppBar position="static">
                <Toolbar>
                    <Typography variant="h6" component="div" sx={{flexGrow: 1}}>
                        File manager
                    </Typography>

                    <ThemeToggle/>
                </Toolbar>
            </AppBar>
        </Box>
    )
}